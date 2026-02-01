import {
  Turmas,
  useTurmasDataBase,
} from "@/services/database/useTurmaDatabase";
import { colors } from "@/styles/colors";
import { getId } from "@/utils/auth";
import { Feather } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from "react-native";
import Page from "../page";
import Button from "../ui/button";
import Input from "../ui/Input";
import Loading from "../ui/loading";
import ModalBouttonsOptions from "../ui/modalBouutonsOptions";
import { s } from "./styles";

export default function PageList() {
  const [Turmas, setTurmas] = useState<Turmas[]>([]);

  const [openModal, setopenModal] = useState(false);
  const [openDel, setOpenDel] = useState(false);
  const [isloading, setIsLoading] = useState(true);

  const [nome, setNome] = useState("");
  const [id, setId] = useState("");
  const [classe, setClasse] = useState("");
  const [lectivo, setLectivo] = useState("");

  const TurmasDataBase = useTurmasDataBase();

  const handleSaveAddturma = async () => {
    if (nome.trim() === "" || classe.trim() === "" || lectivo.trim() === "") {
      return Alert.alert("Dados Inválidos", "Prença todos os capmos");
    }
    const id = await getId();
    if (!id) {
      return;
    }
    setIsLoading(true);
    try {
      const result = await TurmasDataBase.create({
        nome: nome.toLocaleUpperCase(),
        classe: classe.toLocaleUpperCase(),
        professor_id: Number(id),
        lectivo,
      });

      if (result) {
        await getallturmas();
        Alert.alert("Turma adcionada com sucesso ✔");
      }

      setClasse("");
      setLectivo("");
      setNome("");
      setopenModal(false);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelturma = () => {
    setClasse("");
    setLectivo("");
    setNome("");
    setopenModal(false);
  };

  async function getallturmas() {
    const id = await getId();
    if (!id) {
      return;
    }
    setIsLoading(true);
    const professor_id = Number(id);
    try {
      const result = await TurmasDataBase.getTurmaByProfessorId(professor_id);
      if (result) {
        setTurmas(result);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  const deletarTurmaById = async (id: string) => {
    setIsLoading(true);
    try {
      await TurmasDataBase.deleteTurma(parseInt(id));
      await getallturmas();
    } catch (error) {
      console.log(error);
    } finally {
      setOpenDel(false);
      setId("");
      setNome("");
    }
  };

  useEffect(() => {
    getallturmas();
  }, []);

  return (
    <View style={s.container}>
      <View style={s.header}>
        <Text allowFontScaling={false} style={s.title}>
          Todas as turmas ({Turmas.length})
        </Text>

        <TouchableOpacity onPress={() => setopenModal(true)}>
          <Feather name="plus" size={25} color={colors.blue[900]} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={Turmas}
        keyExtractor={(item) => item.id.toLocaleString()}
        renderItem={({ item }) => (
          <Page
            data={item}
            onLongPress={() => {
              Vibration.vibrate(100);
              setOpenDel(true);
              setId(item.id.toLocaleString());
              setNome(item.nome);
            }}
          />
        )}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={isloading ? <Loading /> : undefined}
        ListHeaderComponent={
          !isloading && Turmas.length < 1 ? (
            <Text
              allowFontScaling={false}
              style={{
                fontSize: 19,
                textAlign: "center",
                color: colors.blue[900],
                fontWeight: "600",
              }}
            >
              Ainda não cadastrou nenhuma turma
              <Text
                allowFontScaling={false}
                style={{
                  fontSize: 16,
                  textAlign: "center",
                  color: colors.blue[400],
                  fontWeight: "600",
                }}
              >
                (Clica no icon + para cadastrar)
              </Text>
            </Text>
          ) : undefined
        }
        style={s.list}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <View style={s.seperator} />}
      />

      <Modal
        statusBarTranslucent
        visible={openModal}
        animationType="fade"
        style={s.Modal}
        backdropColor={"rgba(0,0,0,0.5)"}
      >
        <View style={s.bottomSheet}>
          <View style={s.cardModal}>
            <ScrollView
              showsHorizontalScrollIndicator={false}
              style={{
                flex: 1,
                height: "100%",
                width: "100%",
                alignSelf: "center",
                alignContent: "center",
                flexDirection: "column",
              }}
            >
              <View
                style={{
                  flex: 1,
                  gap: 19,
                  width: "100%",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text allowFontScaling={false} style={s.titleModal}>
                  Adcionar Turma
                </Text>
                <View style={{ width: "100%", gap: 12 }}>
                  <Input
                    value={nome}
                    onChangeText={setNome}
                    placeholder={"Nome da turma Ex.: 12.I.2"}
                  />
                  <Input
                    value={classe}
                    keyboardType="numeric"
                    onChangeText={setClasse}
                    placeholder={"Classe Ex.: 12"}
                  />
                  <Input
                    value={lectivo}
                    onChangeText={setLectivo}
                    placeholder={"Ano lectivo Ex.: 2025/2026"}
                  />
                </View>
                <View
                  style={{
                    width: "100%",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 16,
                    justifyContent: "space-between",
                  }}
                >
                  <Button
                    style={{
                      flexDirection: "row",
                      gap: 10,
                      alignItems: "center",
                      borderRadius: 12,
                      flex: 1,
                      backgroundColor: colors.red[800],
                      padding: 10,
                    }}
                    label={"Cancelar"}
                    onclick={handleCancelturma}
                  />
                  <Button
                    disabled={isloading}
                    label={"Salvar"}
                    onclick={handleSaveAddturma}
                  />
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <ModalBouttonsOptions
        handleComfirm={() => deletarTurmaById(id)}
        handleCancel={() => setOpenDel(false)}
        title={"Eliminar Turma " + nome}
        decriptions={
          "Deseja mesmo eliminar está turma? Ao elimnar está turma vai perder todos os dados dela. Deseja continuar mesmo assim?"
        }
        show={openDel}
        disebleDeleteButton={isloading}
      />
    </View>
  );
}
