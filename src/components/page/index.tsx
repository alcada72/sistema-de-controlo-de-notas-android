import { useRecentesDatabase } from "@/services/database/useRecentesDatabase";
import { Turmas } from "@/services/database/useTurmaDatabase";
import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { s } from "./styles";
type Props = {
  data: Turmas;
  onLongPress?: () => void;
};

export default function Page({ data, onLongPress }: Props) {
  const recenteDatabase = useRecentesDatabase();
  const handleOpen = async () => {
    try {
      const result = await recenteDatabase.create({
        tipo: "TURMA",
        valor: data.id.toLocaleString(),
      });
      if (result) {
        router.push(`../(ui)/avaliacoes/${data.id}`);
      }
    } catch (error) {
      console.log("Erro ao adcionar turmas recetes", error);
    }
  };
  return (
    <TouchableOpacity
      delayLongPress={1500}
      onLongPress={onLongPress}
      activeOpacity={0.7}
      onPress={handleOpen}
    >
      <View style={s.container}>
        <Feather name="file-text" size={20} color={colors.inputBackground} />

        <Text allowFontScaling={false} numberOfLines={1} style={s.title}>
          {data.nome}
        </Text>
        <Text allowFontScaling={false} numberOfLines={1} style={s.classe}>
          {data.classe}ª Classe
        </Text>
        <TouchableOpacity>
          <Feather name="chevron-right" size={20} color={colors.blue[900]} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
