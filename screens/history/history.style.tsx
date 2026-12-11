import { StyleSheet } from "react-native";

// Same pink as the home screen's "Lancer la partie" button.
const _ACCENT = "#F58874";

export default StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  panel: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "white",
    paddingTop: 60,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: -4, height: 0 },
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  round: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ddd",
  },
  roundCurrent: {
    borderLeftWidth: 3,
    borderLeftColor: _ACCENT,
    paddingLeft: 10,
  },
  roundTitle: {
    fontSize: 16,
    fontWeight: "bold",
    flexShrink: 1,
  },
  roundTitleCurrent: {
    color: _ACCENT,
  },
  empty: {
    fontSize: 14,
    color: "#999",
    fontStyle: "italic",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2,
  },
  rowTeam: {
    fontSize: 15,
    flexShrink: 1,
    marginRight: 8,
  },
  rowPoints: {
    fontSize: 15,
    fontVariant: ["tabular-nums"],
  },
  roundHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  deleteButton: {
    marginLeft: 12,
  },
  totals: {
    marginTop: 6,
    paddingTop: 6,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#eee",
  },
  totalTeam: {
    fontSize: 14,
    color: "#666",
    flexShrink: 1,
    marginRight: 8,
  },
  totalPoints: {
    fontSize: 14,
    fontWeight: "bold",
    fontVariant: ["tabular-nums"],
  },
});
