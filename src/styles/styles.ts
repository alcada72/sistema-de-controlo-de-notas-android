import { StyleSheet } from "react-native";
import { colors } from "./colors";


export const styles = StyleSheet.create({
  titulo: {
    color: colors.gray[900],
    fontSize: colors.fontsize.xl,
    fontWeight: 'bold'
  },
  subtitulo: {
    color: colors.gray[900],
    fontSize: colors.fontsize.md,
    fontWeight: 'bold'
  },
  texto: {
    fontSize: colors.fontsize.md,
    fontWeight: 'normal'
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});