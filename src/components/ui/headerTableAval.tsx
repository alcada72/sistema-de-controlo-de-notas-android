import { colors } from "@/styles/colors";
import React from "react";
import { Text, View } from "react-native";
import { styles } from "../tabela/style";
type Props = {
  trimestre: number;
};
export default function HeaderTableAval({ trimestre }: Props) {
  return (
    <View
      style={[
        styles.seperatorCell,
        {
          flexDirection: "column",
          borderTopWidth: 0.5,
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
          1º Av
        </Text>
        <Text
          allowFontScaling={false}
          style={styles.headeerTrimSubDescriptions}
        >
          2º Av
        </Text>
        <Text
          allowFontScaling={false}
          style={styles.headeerTrimSubDescriptions}
        >
          3º Av
        </Text>
        <Text
          allowFontScaling={false}
          style={styles.headeerTrimSubDescriptions}
        >
          4º Av
        </Text>
      </View>
    </View>
  );
}
