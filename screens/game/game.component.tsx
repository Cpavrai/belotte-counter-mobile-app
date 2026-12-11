import React, { useContext, useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Style from "./game.style";
import { GameContext } from "../../contexts/game.context";
import Confetti from "./confetti.component";
import type { TeamType } from "../../models/Team";

// Minimum vertical distance (px) for a gesture to count as a swipe.
const SWIPE_THRESHOLD = 50;

const GameComponent = ({ navigation }) => {
  const session = useContext(GameContext);
  const [teams, setTeams] = useState<TeamType[]>(session.teams);
  // Index of the team the score prompt is open for, or null when closed.
  const [targetTeam, setTargetTeam] = useState<number | null>(null);
  const [points, setPoints] = useState("");
  // Index of the team that reached the max score, or null while the game is running.
  const [winner, setWinner] = useState<number | null>(null);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, { dx, dy }) =>
          Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx),
        onPanResponderRelease: (_, { dy }) => {
          if (dy > SWIPE_THRESHOLD) {
            setTargetTeam(0); // slide down: first team
          } else if (dy < -SWIPE_THRESHOLD) {
            setTargetTeam(1); // slide up: second team
          }
        },
      }),
    []
  );

  const closePrompt = () => {
    setTargetTeam(null);
    setPoints("");
  };

  const confirmPoints = () => {
    const value = parseInt(points, 10);
    if (targetTeam !== null && !Number.isNaN(value)) {
      const updatedTeams = teams.map((team, index) =>
        index === targetTeam ? { ...team, score: team.score + value } : team
      );
      setTeams(updatedTeams);
      session.setSession({ teams: updatedTeams });
      if (updatedTeams[targetTeam].score >= session.scoreMax) {
        setWinner(targetTeam);
      }
    }
    closePrompt();
  };

  return (
    <View style={Style.container} {...panResponder.panHandlers}>
      <Text style={Style.hint}>↓ {teams[0].name}</Text>
      <View>
        <Text style={Style.font}>{teams[0].name} : {teams[0].score}</Text>
        <Text style={Style.font}>{teams[1].name} : {teams[1].score}</Text>
        <Text style={Style.font}>Score max : {session.scoreMax}</Text>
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
                {teams[0].name} : {teams[0].score}
              </Text>
              <Text style={Style.victoryScore}>
                {teams[1].name} : {teams[1].score}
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
  );
};

export default GameComponent;
