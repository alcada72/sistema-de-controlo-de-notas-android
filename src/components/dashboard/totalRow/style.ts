import { colors } from "@/styles/colors";
import { Dimensions, StyleSheet } from "react-native";
const { width } = Dimensions.get("window")
export const s = StyleSheet.create({
  container: {
    backgroundColor: colors.inputBackground,
    height: width / 2.8,
    width: width * 0.5 - 10,
    marginHorizontal: 5,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    elevation: 2,
  },
  title: {
    fontSize: 19,
    fontWeight: "500",
    color: colors.slate[300],
    textAlign: 'center'
  },
  number: {
    fontSize: 25,
    fontWeight: "700",
    color: colors.slate[100]
  },
})