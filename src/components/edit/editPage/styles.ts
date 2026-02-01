import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    overflow: "hidden",
    padding:10
  },
  title: {
    color: colors.text.primary,
    fontSize:16,
    marginTop:10
  },
  textarea:{
    textAlignVertical:'top',
    borderRadius:8,
      color: colors.text.primary,
        fontSize:20,
  }
  ,
  icon: {
    position: "absolute",
    left: 7,
    top: -16,
  },
  content: {
    width: "100%",
    height: "50%",
    padding:13
  },
  cover: {
    width: "100%",
    height: "50%",
    backgroundColor: colors.gray[600],
  }
});

