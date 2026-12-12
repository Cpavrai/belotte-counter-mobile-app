import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  type TextInputInstance,
  type TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";
import { FONTS } from "../../constants/fonts";

// Fallback when no keyboard event comes (hardware keyboard, web).
const _KEYBOARD_FALLBACK_DELAY = 500;
const _FADE_IN_DURATION = 200;

/** The ✕ button; fades in each time it is mounted. */
const ClearButton = ({ onPress }: { onPress: () => void }) => {
  const [opacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const animation = Animated.timing(opacity, {
      toValue: 1,
      duration: _FADE_IN_DURATION,
      useNativeDriver: Platform.OS !== "web",
    });
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View style={[_styles.clearButtonContainer, { opacity }]}>
      <TouchableOpacity
        // onPressIn, not onPress: the press must land before the input blurs
        // (and removes this button), which happens on mouse down on web.
        onPressIn={onPress}
        style={_styles.clearButton}
        accessibilityRole="button"
        accessibilityLabel="Effacer"
        hitSlop={8}
      >
        <Text style={_styles.clearIcon}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

type Props = TextInputProps & {
  ref?: React.Ref<TextInputInstance>;
};

/**
 * TextInput with a ✕ button that empties it in one tap.
 * The button only shows while the field is focused and has content, and only
 * once the on-screen keyboard has finished opening: the keyboard pushes the
 * inputs up with an animation, and showing the button earlier makes it appear
 * at its final spot before its input gets there.
 */
const ClearableInput = ({ ref, style, value, onChangeText, onFocus, onBlur, ...props }: Props) => {
  const inputRef = useRef<TextInputInstance>(null);
  const [focused, setFocused] = useState(false);
  // True once the layout has settled after focusing (keyboard fully open).
  const [settled, setSettled] = useState(false);
  const showClear = focused && settled && !!value;

  useEffect(() => {
    if (!focused || settled) {
      return undefined;
    }
    const subscription = Keyboard.addListener("keyboardDidShow", () => setSettled(true));
    const timeout = setTimeout(() => setSettled(true), _KEYBOARD_FALLBACK_DELAY);
    return () => {
      subscription.remove();
      clearTimeout(timeout);
    };
  }, [focused, settled]);

  const setRefs = (instance: TextInputInstance | null) => {
    inputRef.current = instance;
    if (typeof ref === "function") {
      ref(instance);
    } else if (ref) {
      ref.current = instance;
    }
  };

  const clear = () => {
    onChangeText?.("");
    inputRef.current?.focus();
  };

  return (
    <View style={_styles.wrapper}>
      <TextInput
        {...props}
        ref={setRefs}
        style={[style, _styles.input]}
        value={value}
        onChangeText={onChangeText}
        onFocus={(event) => {
          setFocused(true);
          // Keyboard already open (e.g. "next" from another field): nothing will move.
          setSettled(Platform.OS === "web" || Keyboard.isVisible());
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          setSettled(false);
          onBlur?.(event);
        }}
      />
      {/* Mounted only while shown, and removed at once on blur (no fade-out,
          which would lag behind the inputs moving back down). */}
      {showClear && <ClearButton onPress={clear} />}
    </View>
  );
};

const _styles = StyleSheet.create({
  wrapper: {
    width: "80%",
    marginVertical: 10,
    justifyContent: "center",
  },
  input: {
    width: "100%",
    marginVertical: 0,
    paddingRight: 36,
  },
  clearButtonContainer: {
    position: "absolute",
    right: 12,
  },
  clearButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#ccc",
    alignItems: "center",
    justifyContent: "center",
  },
  clearIcon: {
    color: "white",
    fontSize: 9,
    fontFamily: FONTS.bold,
  },
});

export default ClearableInput;
