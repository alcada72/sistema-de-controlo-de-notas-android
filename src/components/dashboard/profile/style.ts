import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({

  container: {
    backgroundColor: colors.slate[100],
    flexDirection: "column",
    alignItems: "center",
  },
  image: {
    height: 150,
    width: 150,
    resizeMode: "cover",
    borderRadius: 9999,
    backgroundColor: colors.slate[300],
    borderColor: colors.blue[900],
    borderWidth: 2,
  },
  name: {
    fontSize: 20,
    textAlign: "center",
    fontWeight: 700
  },
  email: {
    fontSize: 16,
    textAlign: "center",
    fontWeight: 500,
    color: colors.cardBackground,
  }
})