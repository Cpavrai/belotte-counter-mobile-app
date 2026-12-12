import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  Dimensions,
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Style from "./game.style";
import { GameContext } from "../../contexts/game.context";
import Confetti from "./confetti.component";
import ScoreBar from "./score-bar.component";
import HistoryPanel from "../history/history.component";
import { createRound, getTeamScores, type RoundType } from "../../models/Round";
import type { TeamType } from "../../models/Team";

// Minimum distance (px) for a gesture to count as a swipe.
const _SWIPE_THRESHOLD = 50;
// A left swipe starting this close (px) to the right screen edge opens the history.
const _EDGE_WIDTH = 24;
const _NOTICE_DURATION = 3000;

/**
 * Game screen swipes: down/up opens the score prompt for team 1/2, left goes to
 * the next round, and left from the right screen edge opens the history.
 */
const _createSwipeResponder = (
  nextRoundRef: { current: () => void },
  setTargetTeam: (team: number) => void,
  setHistoryOpen: (open: boolean) => void
) => {
  // Where the current touch started; the responder only takes over after the
  // finger has already moved, too late to know the real starting point.
  let touchStartX = 0;
  return PanResponder.create({
    onStartShouldSetPanResponderCapture: (event) => {
      touchStartX = event.nativeEvent.pageX;
      return false;
    },
    onMoveShouldSetPanResponder: (_, { dx, dy }) => Math.abs(dx) > 10 || Math.abs(dy) > 10,
    onPanResponderRelease: (_, { dx, dy }) => {
      if (Math.abs(dy) >= Math.abs(dx)) {
        if (dy > _SWIPE_THRESHOLD) {
          setTargetTeam(0);
        } else if (dy < -_SWIPE_THRESHOLD) {
          setTargetTeam(1);
        }
      } else if (dx < -_SWIPE_THRESHOLD) {
        if (touchStartX >= Dimensions.get("window").width - _EDGE_WIDTH) {
          setHistoryOpen(true);
        } else {
          nextRoundRef.current();
        }
      }
    },
  });
};

type Notice = {
  message: string;
  // True when the notice follows a round change and offers to undo it.
  undoable?: boolean;
};

const GameComponent = ({ navigation }) => {
  const session = useContext(GameContext);
  const insets = useSafeAreaInsets();
  const [teams] = useState<TeamType[]>(session.teams);
  const [rounds, setRounds] = useState<RoundType[]>(() =>
    session.rounds.length > 0 ? session.rounds : [createRound()]
  );
  // Scores are always derived from the rounds, so they can never drift apart.
  const scores = useMemo(() => getTeamScores(rounds, teams.length), [rounds, teams.length]);
  const [historyOpen, setHistoryOpen] = useState(false);
  // Short message shown under the round number (e.g. after a round change).
  const [notice, setNotice] = useState<Notice | null>(null);
  // The swipe handler is created once, so it calls the latest nextRound through this ref.
  const nextRoundRef = useRef<() => void>(() => {});
  // Index of the team the score prompt is open for, or null when closed.
  const [targetTeam, setTargetTeam] = useState<number | null>(null);
  const [points, setPoints] = useState("");
  // Index of the team that reached the max score, or null while the game is running.
  const [winner, setWinner] = useState<number | null>(null);

  // Swipe handling is created once and calls the latest nextRound through a ref.
  // eslint-disable-next-line react-hooks/refs
  const panResponder = useMemo(() => _createSwipeResponder(nextRoundRef, setTargetTeam, setHistoryOpen), []);

  useEffect(() => {
    if (notice === null) {
      return undefined;
    }
    const timeout = setTimeout(() => setNotice(null), _NOTICE_DURATION);
    return () => clearTimeout(timeout);
  }, [notice]);

  const saveRounds = (updatedRounds: RoundType[]) => {
    const updatedScores = getTeamScores(updatedRounds, teams.length);
    setRounds(updatedRounds);
    session.setSession({
      rounds: updatedRounds,
      teams: teams.map((team, index) => ({ ...team, score: updatedScores[index] })),
    });
    return updatedScores;
  };

  const nextRound = () => {
    if (rounds[rounds.length - 1].entries.length === 0) {
      setNotice({ message: "Ajoutez des points avant de passer à la manche suivante" });
      return;
    }
    saveRounds([...rounds, createRound()]);
    setNotice({ message: `Manche n°${rounds.length + 1}`, undoable: true });
  };

  useEffect(() => {
    nextRoundRef.current = nextRound;
  });

  // Only offered while the new round is still empty: entering points clears the notice.
  const undoNextRound = () => {
    saveRounds(rounds.slice(0, -1));
    setNotice(null);
  };

  // A past round is removed; the current one is only emptied, so it stays current.
  const deleteRound = (roundIndex: number) => {
    const isCurrent = roundIndex === rounds.length - 1;
    saveRounds(
      isCurrent
        ? [...rounds.slice(0, -1), createRound()]
        : rounds.filter((_, index) => index !== roundIndex)
    );
    // A pending "Manche n°X · Annuler" would now name the wrong round.
    setNotice(null);
  };

  const closePrompt = () => {
    setTargetTeam(null);
    setPoints("");
  };

  const confirmPoints = () => {
    const value = parseInt(points, 10);
    if (targetTeam !== null && value > 0) {
      setNotice(null);
      const current = rounds[rounds.length - 1];
      const updatedScores = saveRounds([
        ...rounds.slice(0, -1),
        { ...current, entries: [...current.entries, { team: targetTeam, points: value }] },
      ]);
      if (updatedScores[targetTeam] >= session.scoreMax) {
        setWinner(targetTeam);
      }
    }
    closePrompt();
  };

  return (
    <View style={Style.screen}>
      <View style={Style.container} {...panResponder.panHandlers}>
        <Text style={Style.hint}>↓ {teams[0].name}</Text>
        <View style={Style.center}>
          <View style={Style.scoreMax}>
            <Ionicons name="flag-outline" size={14} color="#888" />
            <Text style={Style.scoreMaxText}>Objectif {session.scoreMax} pts</Text>
          </View>
          <Text style={[Style.teamName, Style.team1]}>{teams[0].name}</Text>
          <Text style={[Style.teamScore, Style.team1]}>{scores[0]}</Text>
          <ScoreBar scores={scores} />
          <Text style={[Style.teamScore, Style.team2]}>{scores[1]}</Text>
          <Text style={[Style.teamName, Style.team2]}>{teams[1].name}</Text>
          <Text style={Style.round}>Manche n°{rounds.length}</Text>
          <View style={Style.noticeRow}>
            <Text style={Style.notice}>{notice?.message ?? ""}</Text>
            {notice?.undoable && (
              <TouchableOpacity onPress={undoNextRound} hitSlop={8}>
                <Text style={Style.undo}>Annuler</Text>
              </TouchableOpacity>
            )}
          </View>
          <Text style={Style.hint}>← Glisser : manche suivante</Text>
        </View>
        <Text style={Style.hint}>↑ {teams[1].name}</Text>

        <Modal
          visible={targetTeam !== null}
          transparent
          animationType="fade"
          onRequestClose={closePrompt}
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={Style.modalBackdrop}
          >
            <View style={Style.modalCard}>
              <Text style={Style.font}>
                Points pour {targetTeam !== null ? teams[targetTeam].name : ""}
              </Text>
              <TextInput
                style={{ ...Style.font, ...Style.input }}
                value={points}
                onChangeText={(text) => setPoints(text.replace(/[^0-9]/g, ""))}
                keyboardType="number-pad"
                placeholder="0"
                autoFocus
                returnKeyType="done"
                onSubmitEditing={confirmPoints}
              />
              <View style={Style.modalActions}>
                <TouchableOpacity onPress={closePrompt} style={Style.button}>
                  <Text style={Style.buttonText}>Annuler</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={confirmPoints}
                  style={{ ...Style.button, ...Style.buttonPrimary }}
                >
                  <Text style={{ ...Style.buttonText, ...Style.buttonTextPrimary }}>
                    Valider
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>

        <Modal visible={winner !== null} animationType="fade" onRequestClose={() => navigation.popToTop()}>
          {winner !== null && (
            <View style={Style.victoryScreen}>
              <Confetti />
              <View style={Style.victoryCard}>
                <Text style={Style.victoryTitle}>🏆</Text>
                <Text style={Style.victoryTitle}>{teams[winner].name} a gagné !</Text>
                <Text style={Style.victoryScore}>
                  {teams[0].name} : {scores[0]}
                </Text>
                <Text style={Style.victoryScore}>
                  {teams[1].name} : {scores[1]}
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.popToTop()}
                  style={{ ...Style.button, ...Style.victoryButton }}
                >
                  <Text style={{ ...Style.buttonText, ...Style.victoryButtonText }}>
                    Nouvelle partie
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </Modal>
      </View>

      <TouchableOpacity
        onPress={() => setHistoryOpen(true)}
        style={[Style.historyButton, { top: insets.top + 12 }]}
        accessibilityRole="button"
        accessibilityLabel="Historique des manches"
        hitSlop={8}
      >
        <Ionicons name="time-outline" size={28} color="#F58874" />
      </TouchableOpacity>

      {/* Sibling of the game view, so its touches never reach the game's swipes. */}
      <HistoryPanel
        visible={historyOpen}
        onClose={() => setHistoryOpen(false)}
        onDeleteRound={deleteRound}
        rounds={rounds}
        teams={teams}
      />
    </View>
  );
};

export default GameComponent;
