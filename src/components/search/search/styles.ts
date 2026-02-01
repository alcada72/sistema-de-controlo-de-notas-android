import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  container: {
    alignItems: "flex-start",
    padding: 1,
    overflow:"hidden",
    elevation:2,
    backgroundColor:colors.textSecondary,
    borderRadius:10,
    marginBottom:4
  },
  content: {
    flexDirection: "column",
    gap: 5,
    padding: 10,
  },
  title: {
    fontSize: 19,
    fontWeight: "700",
    color:colors.gray[900]
  },
  subtitle: {
    fontSize: 19,
    fontWeight: "600",
    color:colors.gray[800]
  }
});
