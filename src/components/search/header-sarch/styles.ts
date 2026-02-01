import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    padding: 10,
    paddingVertical: 10,
    backgroundColor: colors.blue[900],
    elevation:2
  },
  input: {
    flex: 1,
    borderRadius: 32,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderColor: colors.gray[300],
    backgroundColor: colors.inputBackground,
    borderWidth: 1,
    paddingHorizontal: 10
  }
});

