import React, { useState } from "react";
import { FlatList, Text, View } from "react-native";

import {
  Recentes,
  useRecentesDatabase,
} from "@/services/database/useRecentesDatabase";
import { useFocusEffect } from "@react-navigation/native";
import Recent from "../recent";
import { s } from "./styles";

export default function RecentList() {
  const [recentList, setrecentList] = useState<Recentes[]>([]);
  const [loading, setloading] = useState(true);

  const recentesDatabase = useRecentesDatabase();

  async function getRecetesTurmas() {
    setloading(true);
    try {
      const resust = await recentesDatabase.getRecetes("TURMA");
      if (resust) {
        setrecentList(resust);
      }
    } catch (error) {
      console.log("erro ao buscar recetes turma", error);
    } finally {
      setloading(false);
    }
  }

  useFocusEffect(
    React.useCallback(() => {
      getRecetesTurmas();
    }, [])
  );

  async function deleteRecent(id: number) {
    try {
      await recentesDatabase.deleteRecetes(id);
      await getRecetesTurmas();
    } catch (error) {
      console.log(error);
    }
  }
  if (!loading && recentList.length === 0) {
    return null;
  }
  return (
    <View style={s.container}>
      <Text style={s.title}>Abertas recentemente</Text>
      <FlatList
        data={recentList}
        keyExtractor={(item) => item.id.toLocaleString()}
        renderItem={({ item }) => (
          <Recent data={item} onDelete={() => deleteRecent(Number(item.id))} />
        )}
        horizontal
        ListFooterComponent={<View style={{ width: 10 }} />}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.content}
        style={s.content}
      />
    </View>
  );
}
