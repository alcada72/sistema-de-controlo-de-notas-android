import React from "react";
import { Text, View } from "react-native";
import { s } from "./style";
type Props = {

  data: {
    id: string;
    title: string;
  };
};

export default function ToatalRow({ data }: Props) {
  return (
    <View style={s.container}>
      <Text style={s.title}>{data.title}</Text>
      <View>
        <Text style={s.number}> {data.id}  </Text>
      </View>
    </View>
  );
}
