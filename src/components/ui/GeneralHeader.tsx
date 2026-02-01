import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { TouchableOpacity, View } from "react-native";

type Props = {
  children: React.ReactNode;
};

export default function GeneralHeader({ children }: Props) {
  return (
    <View
      style={{
        backgroundColor: colors.blue[900],
        paddingHorizontal: 2,
        paddingVertical:15,
        alignItems: "center",
        flexDirection: "row",
      }}
    >
      <TouchableOpacity
        activeOpacity={0.7}
        style={{ paddingRight: 2 }}
        onPress={() => router.back()}
      >
        <Feather name="chevron-left" size={40} color={colors.gray[300]} />
      </TouchableOpacity>
      <View style={{ flex: 1 }}>{children}</View>
    </View>
  );
}
