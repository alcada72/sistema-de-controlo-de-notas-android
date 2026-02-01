import { Recentes } from "@/services/database/useRecentesDatabase";
import {
  Turmas,
  useTurmasDataBase,
} from "@/services/database/useTurmaDatabase";
import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { s } from "./styles";
type Props = {
  data: Recentes;
  onDelete?: () => void;
};

export default function Recent({ data, onDelete }: Props) {
  const [Turma, setTurmas] = useState<Turmas>();
  const TurmasDataBase = useTurmasDataBase();
  async function getdetalhes() {
    try {
      const result = await TurmasDataBase.getTurmaById(Number(data.valor));
      if (result) {
        setTurmas(result);
      }
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    getdetalhes();
  }, [data]);

  return (
    <TouchableOpacity
      style={s.container}
      activeOpacity={0.7}
      onPress={() => router.push(`../(ui)/avaliacoes/${Turma?.id}`)}
    >
      <View style={s.cover} />
      <TouchableOpacity
        activeOpacity={0.7}
        style={s.deleteButton}
        onPress={onDelete}
      >
        <Feather name="x" size={20} color={colors.red[900]} />
      </TouchableOpacity>
      <View style={s.content}>
        <Feather
          name="book-open"
          style={s.icon}
          size={35}
          color={colors.gray[100]}
        />
        <Text allowFontScaling={false} style={s.title} numberOfLines={1}>
          {Turma?.nome.toLocaleUpperCase()}
        </Text>
        <Text allowFontScaling={false} style={s.subtitle} numberOfLines={1}>
          {Turma?.lectivo.toLocaleUpperCase()}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
