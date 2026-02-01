import { colors } from "@/styles/colors";
import React from "react";
import { TextInput, View } from "react-native";
import { s } from "./styles";

export default function EditPage() {
  return (
    <View style={s.container}>
      <TextInput multiline numberOfLines={35} autoFocus placeholder="Digite aqui..." placeholderTextColor={colors.gray[500]} style={s.textarea} />
    </View>
  );
}
