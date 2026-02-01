import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 19,
    fontStyle: "normal",
    fontWeight: "500",
    color: colors.text.primary
  },
  seperator: {
    flex: 1,
    width: '100%',
    height: 0.5,
    backgroundColor: colors.slate[700],
    marginLeft: 42
  },
});
