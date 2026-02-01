import Input from "@/components/ui/Input";
import Button from "@/components/ui/button";
import { useProfessorDataBase } from "@/services/database/useProfessorDatabase";
import { colors } from "@/styles/colors";
import { saveAuth } from "@/utils/auth";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Text, View } from "react-native";
import AwaitingModal from "../../ui/awaitingModal";
import { s } from "./style";

export default function SinginForm() {
  const [isloading, setisloading] = useState(false);
  const [senha, setSenha] = useState("");
  const professorDatabase = useProfessorDataBase();

  const handleloginUser = async () => {
    if (senha.length < 6) {
      return Alert.alert(
        "Erro de autenticação",
        "A senha tem que ter no minimo 6 caracteres"
      );
    }
    setisloading(true);
    try {
      const response = await professorDatabase.loginProfessor(senha);
      if (response) {
        setSenha("");
        Alert.alert(
          "Login bem sucedido",
          "Bem vindo de volta " + response.nome.toLocaleUpperCase()
        );
        await saveAuth(response.id.toLocaleString());
        router.replace("/(tabs)");
      } else {
        return Alert.alert("Erro de autenticação", "Senha incorrecta");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setSenha("");
      setTimeout(() => {
        setisloading(false);
      }, 1000);
    }
  };

  return (
    <View style={[s.container, { flex: 1 / 3, height: 20 }]}>
      <View style={s.contentText}>
        <Text allowFontScaling={false} style={s.title}>
          PIN de acesso
        </Text>
      </View>
      <Input
        value={senha}
        onChangeText={setSenha}
        placeholder={"Insira o seu PIN"}
        style={{
          flex: 1,
          color: colors.gray[900],
          textAlign:'center',
          fontWeight:700,
          fontSize: 20,
          letterSpacing: 1,
          paddingHorizontal: 10,
        }}
        password
      />
      <Button onclick={handleloginUser} label={"Entrar"} />
      <AwaitingModal showModal={isloading} />
    </View>
  );
}
