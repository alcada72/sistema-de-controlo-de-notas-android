import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const s = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "column",
    gap: 16,
    alignItems: "center",
    padding: 16,
    marginTop:10
  },
  title:{
    textAlign:'center',
    fontSize:16,
    fontWeight:'600',
    color:colors.gray[800]
  },
  htitle:{
    textAlign:'center',
    fontSize:25,
    fontWeight:'700',
    color:colors.gray[800]
  },
  contentText:{
    marginBottom:10
  }
})