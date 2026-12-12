import { StyleSheet } from "react-native";
import { FONTS } from "../../constants/fonts";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    width: "100%",
  },
  keyboardAvoidingView: {
    flex: 1
  },
  image: {
    flex: 0.5,
    height: undefined,
    width: "50%",
    alignSelf: "center",
    resizeMode: "contain",
  },
  font: {
    fontSize: 20,
    fontFamily: FONTS.regular,
  },
  input: {
    marginVertical: 10,
    width: "80%",
    backgroundColor: "white",
    padding: 15,
    borderWidth: 1,
    borderRadius: 5,
  },
  button: {
    backgroundColor: "#F58874",
  },
  reroll: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  rerollText: {
    color: "#F58874",
    fontSize: 16,
    fontFamily: FONTS.bold,
  },
  buttonText: {
    textAlign: "center",
    color: "white",
    fontSize: 20,
    fontFamily: FONTS.bold,
  },
});
