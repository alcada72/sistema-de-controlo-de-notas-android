import { styles } from "@/styles/styles";
import { StyleSheet } from "react-native";
import { colors } from './../../styles/colors';

export const s = StyleSheet.create({
  container: {
    width: "100%",
    gap: 10
  },
  title: {
    marginLeft: 20,
    ...styles.subtitulo
  },
  subtitle: {
    color: colors.text.primary,
    fontWeight: "normal",
  },
  content: {
    gap: 12,
    paddingHorizontal: 12
  }
});

