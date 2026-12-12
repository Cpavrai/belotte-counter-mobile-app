import { StyleSheet } from "react-native";
import { FONTS } from "../../constants/fonts";
import { TEAM_COLORS } from "../../constants/colors";

export default StyleSheet.create({
  screen: {
    flex: 1,
    // Swipes are mouse drags on web: without this they select text first.
    userSelect: "none",
  },
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 60,
    width: "100%",
  },
  font: {
    fontSize: 20,
    fontFamily: FONTS.regular,
  },
  center: {
    alignItems: "center",
    alignSelf: "stretch",
    padding: 40,
  },
  teamName: {
    fontSize: 20,
    textAlign: "center",
    fontFamily: FONTS.bold,
  },
  teamScore: {
    fontSize: 40,
    textAlign: "center",
    fontVariant: ["tabular-nums"],
    marginVertical: 8,
    fontFamily: FONTS.extraBold,
  },
  team1: {
    color: TEAM_COLORS[0],
  },
  team2: {
    color: TEAM_COLORS[1],
  },
  scoreMax: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 48,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: "#F2F2F2",
  },
  scoreMaxText: {
    fontSize: 14,
    color: "#888",
    fontFamily: FONTS.semiBold,
  },
  round: {
    fontSize: 20,
    color: "#444",
    marginTop: 48,
    fontFamily: FONTS.bold,
  },
  noticeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    minHeight: 20,
    marginVertical: 8,
  },
  notice: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    fontFamily: FONTS.regular,
  },
  undo: {
    fontSize: 14,
    color: "#F58874",
    fontFamily: FONTS.bold,
  },
  historyButton: {
    position: "absolute",
    right: 16,
  },
  hint: {
    fontSize: 14,
    color: "#999",
    fontFamily: FONTS.regular,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    alignItems: "center",
    justifyContent: "center",
  },
  modalCard: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
  },
  input: {
    width: "100%",
    marginVertical: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    textAlign: "center",
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    width: "100%",
    gap: 12,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonPrimary: {
    backgroundColor: "#1e6fd9",
  },
  buttonText: {
    fontSize: 16,
    fontFamily: FONTS.regular,
  },
  buttonTextPrimary: {
    color: "white",
  },
  victoryScreen: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  victoryCard: {
    // Same pink as the home screen's "Lancer la partie" button.
    backgroundColor: "#F58874",
    borderRadius: 16,
    paddingVertical: 32,
    paddingHorizontal: 24,
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
    zIndex: 1,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  victoryTitle: {
    fontSize: 32,
    color: "white",
    textAlign: "center",
    marginBottom: 16,
    fontFamily: FONTS.bold,
  },
  victoryScore: {
    fontSize: 20,
    color: "white",
    marginVertical: 4,
    fontFamily: FONTS.bold,
  },
  victoryButton: {
    marginTop: 32,
    backgroundColor: "white",
  },
  victoryButtonText: {
    color: "#F58874",
    fontFamily: FONTS.bold,
  },
});
