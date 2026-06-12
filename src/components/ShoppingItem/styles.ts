import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // Empurra a lixeira para a direita
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
  },
  contentLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  text: {
    fontSize: 16,
    color: "#1E293B",
    fontWeight: "500",
  },
  textDone: {
    textDecorationLine: "line-through",
    color: "#94A3B8",
  }
});