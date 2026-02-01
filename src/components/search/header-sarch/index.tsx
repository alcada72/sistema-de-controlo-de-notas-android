import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { TextInput, TouchableOpacity, View } from "react-native";
import { s } from "./styles";
type Props = {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
};
export default function HeaderSsearch({ query, setQuery }: Props) {
  return (
    <View style={s.container}>
      <View style={s.input}>
        <TextInput
          placeholder="Digite aqui o que deseja pesquisar..."
          placeholderTextColor={colors.slate[400]}
          autoFocus={true}
          allowFontScaling={false}
          value={query}
          onChangeText={setQuery}
          keyboardType="web-search"
          inputMode="search"
          style={{ flex: 1, color: colors.slate[100], fontSize: 17 }}
        />
        {query.trim().length > 0 && (
          <TouchableOpacity activeOpacity={0.7} onPress={()=> setQuery("")}>
            <Feather name="x" size={20} color={colors.red[900]} />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity activeOpacity={0.7}>
        <Feather name="search" size={30} color={colors.slate[100]} />
      </TouchableOpacity>
    </View>
  );
}
