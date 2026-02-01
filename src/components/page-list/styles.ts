import { colors } from "@/styles/colors";
import { styles } from "@/styles/styles";
import { Dimensions, StyleSheet } from "react-native";
const { width, height } = Dimensions.get("window");
export const s = StyleSheet.create({
  container: {
    padding: 20,
    gap: 12,
    flex: 1,
    zIndex: 1,

  }
  ,
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  title: { flex: 1, ...styles.subtitulo },
  subtitle: styles.subtitulo,
  list: {
    backgroundColor: colors.slate[200],
    gap: 12,
    paddingVertical: 12,
    borderRadius: 4
  },
  seperator: {
    flex: 1,
    height: 0.5,
    backgroundColor: colors.inputBackground,
    marginLeft: 42
  },
  Modal: {
    flex: 1,
    height,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    marginVertical: 0,
    marginHorizontal: "auto",
    alignSelf: "center",
    alignContent: "center",
    zIndex: 12
  },
  bottomSheet: {
    width: "100%",
    height: "100%",
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    alignContent: "center",
    zIndex: 11
  },
  titleModal: {
    fontSize: 25,
    fontWeight: "600",
    textAlign: "center"
  },

  cardModal: {
    backgroundColor: colors.slate[100],
    padding: 20,
    width: width * 0.9,
    height: height * 0.5,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 13,
    elevation: 16
  }
});

