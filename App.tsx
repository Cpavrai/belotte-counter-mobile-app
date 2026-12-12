import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { FONT_FILES } from './constants/fonts';
import Style from './App.style';
import {
  GameContext,
  GameContextInitalState,
} from "./contexts/game.context";

import GameComponent from "./screens/game/game.component";
import HomeComponent from "./screens/home/home.component";

// Keep the splash screen up until the fonts are loaded, so text never shows in a fallback font.
SplashScreen.preventAutoHideAsync();

const _Stack = createStackNavigator();

const _gameContextValue = GameContextInitalState;
_gameContextValue.setSession = (data: object) => {
  Object.keys(data).forEach((key) => {
    _gameContextValue[key] = data[key];
  });
};

export default function App() {
  const [fontsLoaded, fontError] = useFonts(FONT_FILES);
  const ready = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) {
    return null;
  }

  return (
    <GameContext.Provider value={_gameContextValue}>
        <View style={Style.container}>
          <NavigationContainer>
            <_Stack.Navigator id={undefined} initialRouteName="Home">
              <_Stack.Screen
                name="Home"
                component={HomeComponent}
                options={{
                  headerShown: false,
                }}
              />
              <_Stack.Screen
                name="Game"
                component={GameComponent}
                options={{
                  headerShown: false,
                }}
              />
              {/* <_Stack.Screen
                name="Login"
                component={LoginComponent}
                options={() => ({
                  headerTitle: translate(userContextValue.language, "LOGIN"),
                  headerBackTitleVisible: false,
                })}
              /> */}
            </_Stack.Navigator>
          </NavigationContainer>
        </View>
    </GameContext.Provider>
  );
}
