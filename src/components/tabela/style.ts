import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  table: {
    paddingHorizontal: 0,
    borderTopWidth: 1,
    borderBottomWidth: 0.5,
    flex: 1,
    color: colors.slate[100],
    borderColor: colors.slate[700],
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    flex: 1,
    backgroundColor: colors.blue[900],
    color: colors.slate[100],
  },
  header: {
    fontWeight: "bold",
    textAlign: "center",
    color: colors.slate[100],
  },
  headerTrim: {
    width: 200,
    fontWeight: "bold",
    flex: 1,
    borderColor: colors.slate[100],
    borderBottomWidth: 0.5,
    textAlign: "center",
    textAlignVertical: "center",
    color: colors.slate[100],
  },
  headerTrimSub: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    textAlignVertical: "center",
  },
  headeerTrimSubDescriptions: {
    width: 50,
    flex: 1,
    textAlign: "center",
    textAlignVertical: "center",
    borderRightWidth: 0.5,
    borderWidth: 0,
    borderColor: colors.slate[100],
    color: colors.slate[100],
  },
  colNum: { width: 29 },
  colAluno: { width: 200 },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  cell: {
    paddingHorizontal: 6,
    fontSize: 14,
    borderColor: colors.slate[700],
  },
  seperatorCell: {
    borderRightWidth: 0.5,
    borderWidth: 0,
    borderColor: colors.slate[700],
    height: "100%",
    alignItems: "center",
    flexDirection: "row",
  },
  seperator: {
    flex: 1,
    height: 1,
    backgroundColor: colors.slate[700],
  },
  input: {
    width: 50,
    borderRightWidth: 0.5,
    borderWidth: 0,
    borderColor: colors.slate[700],
    textAlign: "center",
  },
});