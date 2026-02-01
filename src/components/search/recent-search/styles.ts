import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "space-between",
    padding: 1,
    overflow: "hidden",
    flex: 1
  },
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 19,
    fontWeight: "600",
    color: colors.gray[800]
  },
  subtitle: {
    fontSize: 12,
    fontWeight: "400",
    color: colors.gray[400]
  }
});
