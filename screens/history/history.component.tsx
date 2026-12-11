import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Animated,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Style from "./history.style";
import { getRoundTotals, type RoundType } from "../../models/Round";
import type { TeamType } from "../../models/Team";

const _ANIMATION_DURATION = 250;
// Minimum horizontal distance (px) for a swipe right to close the panel.
const _SWIPE_THRESHOLD = 50;

type Props = {
  visible: boolean;
  onClose: () => void;
  onDeleteRound: (roundIndex: number) => void;
  rounds: RoundType[];
  teams: TeamType[];
};

/** Right-side panel listing every round and the points entered in it. */
/** Asks for confirmation; Alert is a no-op on web, so the browser dialog is used there. */
const _confirmDelete = (message: string, onConfirm: () => void) => {
  if (Platform.OS === "web") {
    if (window.confirm(message)) {
      onConfirm();
    }
    return;
  }
  Alert.alert("Supprimer cette manche ?", message, [
    { text: "Annuler", style: "cancel" },
    { text: "Supprimer", style: "destructive", onPress: onConfirm },
  ]);
};

const HistoryPanel = ({ visible, onClose, onDeleteRound, rounds, teams }: Props) => {
  const { width } = useWindowDimensions();
  const panelWidth = Math.min(width * 0.8, 360);
  const [progress] = useState(() => new Animated.Value(0));
  // Stays true during the closing animation, so the panel can slide out.
  const [rendered, setRendered] = useState(visible);
  if (visible && !rendered) {
    setRendered(true);
  }

  useEffect(() => {
    if (!rendered) {
      return undefined;
    }
    const animation = Animated.timing(progress, {
      toValue: visible ? 1 : 0,
      duration: _ANIMATION_DURATION,
      useNativeDriver: Platform.OS !== "web",
    });
    animation.start(({ finished }) => {
      if (finished && !visible) {
        setRendered(false);
      }
    });
    return () => animation.stop();
  }, [visible, rendered, progress]);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, { dx, dy }) => dx > 10 && Math.abs(dx) > Math.abs(dy),
        onPanResponderRelease: (_, { dx }) => {
          if (dx > _SWIPE_THRESHOLD) {
            onClose();
          }
        },
      }),
    [onClose]
  );

  if (!rendered) {
    return null;
  }

  const currentRound = rounds.length - 1;

  return (
    <View style={StyleSheet.absoluteFill}>
      <Animated.View
        style={[Style.backdrop, { opacity: progress }]}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Fermer l'historique"
        />
      </Animated.View>
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          Style.panel,
          {
            width: panelWidth,
            transform: [
              {
                translateX: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [panelWidth, 0],
                }),
              },
            ],
          },
        ]}
      >
        <Text style={Style.title}>Historique</Text>
        <ScrollView contentContainerStyle={Style.list}>
          {rounds
            .map((round, index) => ({ round, index }))
            .reverse()
            .map(({ round, index }) => {
              const totals = getRoundTotals(round, teams.length);
              const isCurrent = index === currentRound;
              return (
                <View key={index} style={[Style.round, isCurrent && Style.roundCurrent]}>
                  <View style={Style.roundHeader}>
                    <Text style={[Style.roundTitle, isCurrent && Style.roundTitleCurrent]}>
                      Manche n°{index + 1}
                      {isCurrent ? " · en cours" : ""}
                    </Text>
                    {round.entries.length > 0 && (
                      <TouchableOpacity
                        onPress={() =>
                          _confirmDelete(
                            isCurrent
                              ? `Tous les points de la manche n°${index + 1} seront effacés.`
                              : `La manche n°${index + 1} sera supprimée et les suivantes renumérotées.`,
                            () => onDeleteRound(index)
                          )
                        }
                        style={Style.deleteButton}
                        accessibilityRole="button"
                        accessibilityLabel={`Supprimer la manche n°${index + 1}`}
                        hitSlop={8}
                      >
                        <Ionicons name="trash-outline" size={18} color="#999" />
                      </TouchableOpacity>
                    )}
                  </View>
                  {round.entries.length === 0 ? (
                    <Text style={Style.empty}>{"Aucun point pour l'instant"}</Text>
                  ) : (
                    round.entries.map((entry, entryIndex) => (
                      <View key={entryIndex} style={Style.row}>
                        <Text style={Style.rowTeam} numberOfLines={1}>
                          {teams[entry.team].name}
                        </Text>
                        <Text style={Style.rowPoints}>+{entry.points}</Text>
                      </View>
                    ))
                  )}
                  {round.entries.length > 0 && (
                    <View style={Style.totals}>
                      {teams.map((team, teamIndex) => (
                        <View key={teamIndex} style={Style.row}>
                          <Text style={Style.totalTeam} numberOfLines={1}>
                            Total {team.name}
                          </Text>
                          <Text style={Style.totalPoints}>{totals[teamIndex]}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              );
            })}
        </ScrollView>
      </Animated.View>
    </View>
  );
};

export default HistoryPanel;
