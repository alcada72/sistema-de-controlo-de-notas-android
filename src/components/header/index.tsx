import {
  Professor,
  useProfessorDataBase,
} from "@/services/database/useProfessorDatabase";
import { colors } from "@/styles/colors";
import { getId } from "@/utils/auth";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { s } from "./styles";

export default function Header() {
  const [professor, setprofessor] = useState<Omit<Professor, "id">>({
    nome: "User Admin",
    email: "",
    senha: "",
  });

  const professorDataBase = useProfessorDataBase();

  const loadDataUser = async () => {
    const id = await getId();
    if (!id) {
      router.replace("/(auth)");
      return;
    }
    try {
      const result = await professorDataBase.getProfessorById(parseInt(id));
      if (result) {
        setprofessor(result);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadDataUser();
  }, []);

  return (
    <View style={s.container}>
      <View style={s.user}>
        <Text numberOfLines={1} allowFontScaling={false} style={s.name}>
          {professor?.nome.toLocaleUpperCase()}
        </Text>
      </View>

      <TouchableOpacity onPress={() => router.navigate("/(ui)/dashboard")}>
        <Feather name="pie-chart" size={25} color={colors.slate[100]} />
      </TouchableOpacity>
    </View>
  );
}
