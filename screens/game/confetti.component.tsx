import React, { useEffect, useState } from "react";
import { Animated, Easing, Platform, StyleSheet, useWindowDimensions } from "react-native";

const _COLORS = ["#f94144", "#f3722c", "#f9c74f", "#90be6d", "#43aa8b", "#577590", "#c77dff"];
const _PIECE_COUNT = 80;
// Every piece has landed before this delay + fall time; the whole effect stays within 5s.
const _MAX_DELAY = 1500;
const _MIN_FALL = 2500;
const _MAX_FALL = 3500;

const _random = (min: number, max: number) => min + Math.random() * (max - min);

const _createPieces = (width: number) =>
  Array.from({ length: _PIECE_COUNT }, (_, index) => ({
    key: index,
    progress: new Animated.Value(0),
    x: Math.random() * width,
    sway: _random(-40, 40),
    size: _random(6, 12),
    spins: _random(2, 6) * (Math.random() < 0.5 ? -1 : 1),
    color: _COLORS[index % _COLORS.length],
    delay: Math.random() * _MAX_DELAY,
    duration: _random(_MIN_FALL, _MAX_FALL),
  }));

type Props = {
  onDone?: () => void;
};

const Confetti = ({ onDone }: Props) => {
  const { width, height } = useWindowDimensions();
  const [visible, setVisible] = useState(true);

  // Pieces are generated once per mount; resizing mid-animation does not reshuffle them.
  const [pieces] = useState(() => _createPieces(width));

  useEffect(() => {
    const animation = Animated.parallel(
      pieces.map((piece) =>
        Animated.timing(piece.progress, {
          toValue: 1,
          delay: piece.delay,
          duration: piece.duration,
          easing: Easing.linear,
          useNativeDriver: Platform.OS !== "web",
        })
      )
    );
    animation.start(() => {
      setVisible(false);
      onDone?.();
    });
    return () => animation.stop();
  }, [pieces, onDone]);

  if (!visible) {
    return null;
  }

  return (
    <Animated.View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {pieces.map((piece) => (
        <Animated.View
          key={piece.key}
          style={{
            position: "absolute",
            top: 0,
            left: piece.x,
            width: piece.size,
            height: piece.size * 0.5,
            backgroundColor: piece.color,
            transform: [
              {
                translateY: piece.progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-20, height + 20],
                }),
              },
              {
                translateX: piece.progress.interpolate({
                  inputRange: [0, 0.25, 0.5, 0.75, 1],
                  outputRange: [0, piece.sway, 0, -piece.sway, 0],
                }),
              },
              {
                rotate: piece.progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["0deg", `${piece.spins * 360}deg`],
                }),
              },
            ],
          }}
        />
      ))}
    </Animated.View>
  );
};

export default Confetti;
