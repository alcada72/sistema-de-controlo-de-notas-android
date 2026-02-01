import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 16,
    alignItems: "center",
    padding: 10,
    paddingVertical:20,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.gray[400],
    backgroundColor: colors.blue[900],
  },
  image: {
    width: 42,
    height: 42,
    borderRadius: 50
  },
  user: {
    flex: 1,
  },
  name: {
    color: colors.slate[100],
    fontWeight: "700",
    fontSize: 18
  },
  email: {
    color: colors.gray[400],
    fontSize: 14
  },
  modal: {
    backgroundColor: colors.background
  }
});

