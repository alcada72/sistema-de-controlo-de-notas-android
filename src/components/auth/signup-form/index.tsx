import AwaitingModal from "@/components/ui/awaitingModal";
import { useProfessorDataBase } from "@/services/database/useProfessorDatabase";
import { saveAuth } from "@/utils/auth";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Text, View } from "react-native";
import Button from "../../ui/button";
import Input from "../../ui/Input";
import { s } from "./style";

export default function SignupForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmSenha, setConfirmSenha] = useState("");
  const [isloading, setisloading] = useState(false);

  const professorDatabase = useProfessorDataBase();

  const handleCreateUser = async () => {
    if (senha.length < 6) {
      return Alert.alert(
        "Erro de autenticação",
        "A senha tem que ter no minimo 6 caracteres"
      );
    }
    if (
      (!nome && nome.length < 6) ||
      (!email && email.length < 5) ||
      !senha ||
      senha.length < 6
    ) {
      return Alert.alert("Erro", "Prença todos os campos");
    }
    if (senha !== confirmSenha) {
      Alert.alert("Erro", "As senhas não coicidem");
      return;
    }
    setisloading(true);

    try {
      const response = await professorDatabase.create({ nome, email, senha });
      if (response) {
        Alert.alert("Conta criada com sucesso");
        await saveAuth(response.id.toLocaleString());
        router.replace("/(tabs)");
      } else {
        return Alert.alert("Erro Interno", "Tente Novamente");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Erro Interno", "Tente Novamente");
    } finally {
      setisloading(false);
    }
  };

  return (
    <>
      <Text allowFontScaling={false} style={s.htitle}>
        Crie dados de acesso
      </Text>

      <View style={[s.container, { flex: 1, height: 20 }]}>
        <View style={s.contentText}>
          <Text allowFontScaling={false} style={s.title}>
            Insira sua informaçãoes pessoais
          </Text>
        </View>
        <Input value={nome} onChangeText={setNome} placeholder={"Nome"} />
        <Input
          value={email}
          onChangeText={setEmail}
          placeholder={"Email"}
          keyboardType="email-address"
        />
        <Input
          value={senha}
          onChangeText={setSenha}
          placeholder={"seu PIN"}
          password
        />
        <Input
          value={confirmSenha}
          onChangeText={setConfirmSenha}
          placeholder={"Comfirma seu PIN"}
          password
        />
        <Button onclick={handleCreateUser} label={"Criar conta"} />
        <AwaitingModal showModal={isloading} />
      </View>
    </>
  );
}
