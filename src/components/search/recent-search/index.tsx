import { Recentes } from "@/services/database/useRecentesDatabase";
import { colors } from "@/styles/colors";
import { formatRelativeTime } from "@/utils/format-ralative";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { s } from "./styles";
type Props = {
  data: Recentes;
  onPress: (value: string) => void;
};
export default function RecenteSearch({ data, onPress }: Props) {
  return (
    <TouchableOpacity
      style={s.content}
      activeOpacity={0.7}
      onPress={() => onPress(data.valor)}
    >
      <Feather name="rotate-cw" size={20} color={colors.blue[900]} />
      <View style={s.content}>
        <Text style={s.title}>{data.valor}</Text>
        <Text style={s.subtitle}> {formatRelativeTime(data.aberta_em)}</Text>
      </View>
      <Feather name="chevron-right" color={colors.blue[900]} />
    </TouchableOpacity>
  );
}
