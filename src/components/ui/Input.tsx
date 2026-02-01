import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

type Props = TextInputProps & {
  placeholder: string;
  value?: string;
  filled?: boolean;
  password?: boolean;
  onChange?: () => void;
  onEnter?: () => void;
};

export default function Input({
  placeholder,
  password = false,
  value = "",
  onChange,
  onEnter,
  ...rest
}: Props) {
  const [showPassword, setShowPassword] = useState(true);
  return (
    <View style={s.container}>
      <TextInput
        style={s.input}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        allowFontScaling={false}
        secureTextEntry={password && showPassword}
        {...rest}
      />
      {password && (
        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          style={{ marginRight: 10 }}
        >
          <Feather
            name={showPassword ? "eye" : "eye-off"}
            size={25}
            color={colors.blue[900]}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

export const s = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    borderRadius: 12,
    borderColor: colors.gray[500],
    borderWidth: 1,
    flex: 1,
    maxHeight: 50,
  },
  input: {
    flex: 1,
    color: colors.gray[900],
    fontSize: 20,
    letterSpacing: 1,
    paddingHorizontal: 10,
  },
});
