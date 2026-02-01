import { colors } from "@/styles/colors";
import React from "react";
import { View } from "react-native";
import Loading from "./loading";

export default function SuspenseAwait() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.blue[900],
      }}
    >
      <Loading />
    </View>
  );
}
