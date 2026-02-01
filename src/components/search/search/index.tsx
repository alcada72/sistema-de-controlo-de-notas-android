import { searchType } from "@/services/database/useUtilsDatabase";
import { router } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { s } from "./styles";
type Props = {
  data: searchType;
};
export default function Search({ data }: Props) {
  return (
    <View style={s.container}>
      <TouchableOpacity
        style={s.content}
        activeOpacity={0.7}
        onPress={() => router.push(`../(ui)/turma/${data.turma_id}`)}
      >
        <Text style={s.subtitle}>
          Nome: <Text style={s.title}>{data.nome}</Text>
        </Text>
        <Text style={s.subtitle}>Nº: {data.numero}</Text>
        <Text style={s.subtitle}>Turma: {data.nome_turma}</Text>
      </TouchableOpacity>
    </View>
  );
}
