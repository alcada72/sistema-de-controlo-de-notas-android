import { colors } from "@/styles/colors";
import React from "react";
import { Text, View } from "react-native";
import { styles } from "../tabela/style";
type Props = {
  trimestre: number;
};
export default function HeaderTableTrimestre({ trimestre }: Props) {
  return (
    <View
      style={[
        styles.seperatorCell,
        {
          flexDirection: "column",
          borderTopWidth:0.5,
          borderColor: colors.slate[100],
        },
      ]}
    >
      <Text allowFontScaling={false} style={[styles.headerTrim]}>
        {trimestre}º Trimestre
      </Text>
      <View style={styles.headerTrimSub}>
        <Text
          allowFontScaling={false}
          style={styles.headeerTrimSubDescriptions}
        >
          MAC
        </Text>
        <Text
          allowFontScaling={false}
          style={styles.headeerTrimSubDescriptions}
        >
          NNP
        </Text>
        <Text
          allowFontScaling={false}
          style={styles.headeerTrimSubDescriptions}
        >
          NPT
        </Text>
        <Text
          allowFontScaling={false}
          style={styles.headeerTrimSubDescriptions}
        >
          MT
        </Text>
      </View>
    </View>
  );
}
