import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    padding: 16
  },
  title: {
    color: colors.cardBackground,
    fontSize: 21,
    fontWeight: '700',
    flex: 1,
    textTransform: 'uppercase'
  },
  classe: {
    color: colors.inputBackground,
    fontSize: 16,
    textTransform: 'lowercase'
  },

});

