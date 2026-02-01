import {
  Recentes,
  useRecentesDatabase,
} from "@/services/database/useRecentesDatabase";
import {
  searchType,
  useUtilsDatabase,
} from "@/services/database/useUtilsDatabase";
import { colors } from "@/styles/colors";
import React, { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, View } from "react-native";
import HeaderSsearch from "../header-sarch";
import RecenteSearch from "../recent-search";
import Search from "../search";
import { s } from "./styles";

export default function RecenteSearchList() {
  const [data, setData] = useState<searchType[]>([]);
  const [recetes, setReetes] = useState<Recentes[]>([]);
  const [query, setquery] = useState("");
  const ultisdatabase = useUtilsDatabase();
  const recenteDatabase = useRecentesDatabase();

  const SearchFunctions = async () => {
    try {
      const result = await ultisdatabase.searchAluno(query);
      setData(result);
    } catch (error) {
      console.log(error);
    }
  };

  async function getRecetesPesquisas() {
    try {
      const resust = await recenteDatabase.getRecetes("PESQUISA");
      if (resust) {
        setReetes(resust);
      }
    } catch (error) {
      console.log("erro ao buscar recetes turma", error);
    }
  }

  const saveQuery = async (q: string) => {
    try {
      await recenteDatabase.create({
        tipo: "PESQUISA",
        valor: q,
      });
    } catch (error) {
      console.log("Erro ao adcionar turmas recetes", error);
    }
  };

  useEffect(() => {
    if (query.trim().length < 1) {
      setTimeout(async () => {
        return await getRecetesPesquisas();
      }, 0.1);
    }
    setTimeout(async () => {
      await SearchFunctions();
    }, 300);
    setTimeout(async () => {
      if (query.trim().length >= 3) {
        await saveQuery(query.trim());
      }
    }, 1500);
  }, [query]);

  return (
    <View style={s.container}>
      <HeaderSsearch query={query} setQuery={setquery} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {query.trim().length < 1 ? (
          <>
            <Text
              style={{
                textAlign: "left",
                marginLeft: 10,
                fontSize: 16,
                color: colors.gray[700],
              }}
            >
              Pesquisados recentemente:
            </Text>
            <FlatList
              data={recetes}
              keyExtractor={(item) => item.id.toLocaleString()}
              renderItem={({ item }) => (
                <RecenteSearch data={item} onPress={(e) => setquery(e)} />
              )}
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
              style={{ paddingHorizontal: 10 }}
              ItemSeparatorComponent={() => <View style={s.seperator} />}
            />
          </>
        ) : (
          <FlatList
            data={data}
            keyExtractor={(item) => item.id.toLocaleString()}
            renderItem={({ item }) => <Search data={item} />}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            style={{ gap: 15, marginVertical: 10, paddingHorizontal: 10 }}
          />
        )}

        {data.length === 0 && query.trim() && (
          <Text
            style={{
              textAlign: "center",
              fontSize: 18,
              color: colors.gray[700],
            }}
          >
            Nenhum resultado encontrado
          </Text>
        )}
      </ScrollView>
    </View>
  );
}
