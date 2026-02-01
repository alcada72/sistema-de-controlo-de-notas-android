import imagePath from "@/constant/imagePath";
import {
  Professor,
  useProfessorDataBase,
} from "@/services/database/useProfessorDatabase";
import { getId } from "@/utils/auth";
import React, { useEffect, useState } from "react";
import { Image, Text, View } from "react-native";
import { s } from "./style";

export default function Profile() {
  const [professor, setprofessor] = useState<Professor>();
  const profeesorDatabase = useProfessorDataBase();

  const handleGetData = async () => {
    const id = await getId();
    if (!id) {
      return;
    }

    try {
      const result = await profeesorDatabase.getProfessorById(Number(id));
      if (result) {
        setprofessor(result);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleGetData();
  }, []);

  return (
    <View style={s.container}>
      <Image source={imagePath.default} style={s.image} />
      <View style={{ marginHorizontal: 25, marginVertical: 10 }}>
        <Text allowFontScaling={false} numberOfLines={2} style={s.name}>
          {professor?.nome}
        </Text>
        <Text allowFontScaling={false} numberOfLines={1} style={s.email}>
          {professor?.email}
        </Text>
      </View>
    </View>
  );
}
