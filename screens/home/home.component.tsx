import React, { useRef, useState } from "react";
import { View, Image, TouchableOpacity, type TextInputInstance, Keyboard, KeyboardAvoidingView, Platform, Text } from "react-native";
import Style from "./home.style";
import HomeFunctions from "./home.functions";
import { Ionicons } from "@expo/vector-icons";
import { GameContext } from "../../contexts/game.context";
import ClearableInput from "./clearable-input.component";
import { suggestTeamNames } from "./team-names";

const _DEFAULT_SCORE_MAX = 1000;

const HomeComponent = ({ navigation: { navigate } }) => {
  const secondTeamNameInput = useRef<TextInputInstance>(null);
  const scoreMaxInput = useRef<TextInputInstance>(null);
  // Random suggestions, picked when the screen opens and re-rolled with the dice.
  const [suggestedNames] = useState(suggestTeamNames);
  const [firstTeamName, setFirstTeamName] = useState(suggestedNames[0]);
  const [secondTeamName, setSecondTeamName] = useState(suggestedNames[1]);

  const rerollTeamNames = () => {
    const [first, second] = suggestTeamNames();
    setFirstTeamName(first);
    setSecondTeamName(second);
  };
  // Kept as text so the field can be emptied; parsed when the game starts.
  const [scoreMax, setScoreMax] = useState(String(_DEFAULT_SCORE_MAX));

  const startGame = (setSession: Function) =>
    HomeFunctions.startGame(
      setSession,
      {
        teams: [
          { name: firstTeamName, score: 0 },
          { name: secondTeamName, score: 0 },
        ],
        rounds: [],
        scoreMax: parseInt(scoreMax, 10) || _DEFAULT_SCORE_MAX,
      },
      navigate
    );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={Style.keyboardAvoidingView}>
      <GameContext.Consumer>
        {({ setSession }) => (
          <TouchableOpacity
            style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
            onPress={() => Keyboard.dismiss()}
            activeOpacity={1}
          >
            <View style={Style.container}>
              <Image
                source={require("../../assets/cards.png")}
                style={Style.image}
              ></Image>
              <View style={{flex: 0.5, width: "100%", alignItems: "center"}}>
                <ClearableInput
                  style={{ ...Style.font, ...Style.input }}
                  value={firstTeamName}
                  placeholder={"Nom de la première équipe"}
                  onChangeText={setFirstTeamName}
                  enablesReturnKeyAutomatically
                  onSubmitEditing={() => secondTeamNameInput.current?.focus()}
                  autoCapitalize="none"
                  returnKeyType="next"
                />
                <ClearableInput
                  style={{ ...Style.font, ...Style.input }}
                  value={secondTeamName}
                  placeholder={"Nom de la deuxième équipe"}
                  onChangeText={setSecondTeamName}
                  enablesReturnKeyAutomatically
                  autoCapitalize="none"
                  returnKeyType="next"
                  ref={secondTeamNameInput}
                  onSubmitEditing={() => scoreMaxInput.current?.focus()}
                />
                <TouchableOpacity
                  onPress={rerollTeamNames}
                  style={Style.reroll}
                  accessibilityRole="button"
                  accessibilityLabel="Proposer d'autres noms d'équipe"
                  hitSlop={8}
                >
                  <Ionicons name="dice-outline" size={20} color="#F58874" />
                  <Text style={Style.rerollText}>Autres noms</Text>
                </TouchableOpacity>
                <ClearableInput
                  style={{ ...Style.font, ...Style.input }}
                  value={scoreMax}
                  keyboardType={'numeric'}
                  placeholder={"Nombre de point de la partie"}
                  onChangeText={(text) => setScoreMax(text.replace(/[^0-9]/g, ""))}
                  enablesReturnKeyAutomatically
                  autoCapitalize="none"
                  returnKeyType="go"
                  ref={scoreMaxInput}
                  onSubmitEditing={() => startGame(setSession)}
                />
                <TouchableOpacity onPress={() => startGame(setSession)} style={{ ...Style.font, ...Style.input, ...Style.button }}>
                  <Text style={Style.buttonText}>Lancer la partie</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
      </GameContext.Consumer>
    </KeyboardAvoidingView>
  );
};

export default HomeComponent;