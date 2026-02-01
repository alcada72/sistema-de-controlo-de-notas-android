import { colors } from "@/styles/colors";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export const tecladoOtp = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "⌫",
  "0",
  "",
];

type Props = {
  onPress: (value: string) => void;
  isLogin?: boolean;
};

export function OtpKeyboard({ onPress, isLogin = false }: Props) {
  return (
    <View style={styles.container}>
      {tecladoOtp.map((item, index) => {
        const isEmpty = item === "";
        return (
          <Pressable
            disabled={isLogin}
            key={index}
            onPress={() => !isEmpty && onPress(item)}
            style={[
              styles.key,
              isEmpty && {
                backgroundColor: "transparent",
                borderColor: "transparent",
              },
            ]}
          >
            {!isEmpty && (
              <Text
                style={{
                  fontSize: 28,
                  fontWeight: "700",
                  color: colors.blue[900],
                }}
              >
                {item}
              </Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "70%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    paddingTop: 10,
  },
  key: {
    width: 70,
    height: 70,
    borderRadius: 16,
    borderColor: colors.blue[900],
    borderWidth: 0.5,
    alignItems: "center",
    justifyContent: "center",
  },
});
