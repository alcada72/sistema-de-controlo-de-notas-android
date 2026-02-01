import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  container: {
    width: 134,
    height: 100,
    borderRadius: 10,
    backgroundColor: colors.inputBackground,
    overflow: "hidden",
  },
  title: {
    color: colors.text.primary,
    fontSize: 19,
    fontWeight: 800
  },
  subtitle: {
    color: colors.text.primary,
  },
  icon: {
    position: "absolute",
    left: 7,
    top: -30,
  },
  deleteButton: {
    position: "absolute",
    right: 7,
    top: 1,
  },
  content: {
    width: "100%",
    height: "80%",
    padding: 13,
    marginTop: 10
  },
  cover: {
    width: "100%",
    height: "20%",
    backgroundColor: colors.textSecondary,
  }
});

