import { StyleSheet } from "react-native";

export default StyleSheet.create({
  screen: {
    flex: 1,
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
  },
  center: {
    alignItems: "center",
    padding: 40,
  },
  round: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#F58874",
    marginTop: 12,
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
  },
  undo: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#F58874",
  },
  historyButton: {
    position: "absolute",
    right: 16,
  },
  hint: {
    fontSize: 14,
    color: "#999",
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
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 16,
  },
  victoryScore: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    marginVertical: 4,
  },
  victoryButton: {
    marginTop: 32,
    backgroundColor: "white",
  },
  victoryButtonText: {
    color: "#F58874",
    fontWeight: "bold",
  },
});
