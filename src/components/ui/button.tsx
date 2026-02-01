import { colors } from "@/styles/colors";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";
import Loading from "./loading";
type Props = TouchableOpacityProps & {
  onclick?: () => void;
  label: string;
  disabled?: boolean;
};
export default function Button({
  label,
  onclick,
  disabled = false,
  ...rest
}: Props) {
  return (
    <TouchableOpacity
      disabled={disabled}
      style={s.container}
      onPress={onclick}
      activeOpacity={0.9}
      {...rest}
    >
      <View style={s.TextConten}>
        <Text style={s.Text} allowFontScaling={false}>
          {disabled ? <Loading /> : label}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export const s = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    flex: 1,
    maxHeight: 50,
    backgroundColor: colors.blue[900],
    padding: 10,
  },
  TextConten: { flex: 1, alignItems: "center" },
  Text: {
    flex: 1,
    color: colors.slate[100],
    fontSize: 18,
    letterSpacing: 1,
    paddingHorizontal: 10,
  },
});
