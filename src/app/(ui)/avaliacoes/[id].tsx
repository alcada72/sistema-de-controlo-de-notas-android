import ExcelNotasScreenAvaliacoes from "@/components/tabela/exelnotascrenAvaliacoes";
import Button from "@/components/ui/button";
import GeneralHeader from "@/components/ui/GeneralHeader";
import Input from "@/components/ui/Input";
import Loading from "@/components/ui/loading";
import { useAlunosDataBase } from "@/services/database/useAlunosDatabase";
import {
  Turmas,
  useTurmasDataBase,
} from "@/services/database/useTurmaDatabase";
import { colors } from "@/styles/colors";
import { styles } from "@/styles/styles";
import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

export default function Page() {
  const { id } = useLocalSearchParams();
  const [openModal, setopenModal] = useState(false);
  const [Turma, setTurmas] = useState<Turmas>();
  const [nome, setNome] = useState("");
  const [numero, setNumero] = useState("");
  const [isloading, setIsLoading] = useState(true);

  const AlunoDatabase = useAlunosDataBase();
  const TurmaDatabase = useTurmasDataBase();

  async function getallturmas() {
    if (!id) {
      return;
    }
    setIsLoading(true);

    try {
      const result = await TurmaDatabase.getTurmaById(Number(id));
      if (result) {
        setTurmas(result);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (!id) {
      return;
    }
    getallturmas();
  }, [id]);

  const handleSaveAddturma = async () => {
    if (nome.trim() === "" || numero.trim() === "") {
      return Alert.alert("Dados Inválidos", "Prença todos os capmos");
    }
    setIsLoading(true);
    const turmaId = Number(id);
    try {
      const result = await AlunoDatabase.create({
        nome: nome.trim(),
        numero: Number(numero.trim()),
        turmaId,
      });

      if (result) {
        await getallturmas();
        Alert.alert("Turma adcionada com sucesso ✔");
      }

      setNumero("");
      setNome("");
      setopenModal(false);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelturma = () => {
    setNumero("");
    setNome("");
    setopenModal(false);
  };

  return (
    <SafeAreaView
      edges={["bottom", "left", "right", "top"]}
      style={{ backgroundColor: colors.slate[100], flex: 1 }}
    >
      <GeneralHeader>
        <View
          style={{
            flex: 1,
            gap:12,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              flex: 1,
              textAlign: "left",
              fontSize: 20,
              fontWeight: "700",
              color: colors.slate[100],
              textTransform: "uppercase",
            }}
          >
            {Turma?.nome} - {Turma?.lectivo}
          </Text>
          <TouchableOpacity onPress={() => setopenModal(true)}>
            <Feather name="user-plus" size={25} color={colors.slate[200]} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push(`/(ui)/turma/${id}`)}
          >
            <Feather name="table" size={25} color={colors.slate[200]} />
          </TouchableOpacity>
        </View>
      </GeneralHeader>

      <ScrollView style={{ flex: 1 }}>
        <ExcelNotasScreenAvaliacoes turmaId={Number(id)} />
        {isloading && <Loading />}
      </ScrollView>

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
                  Adcionar Aluno a Turma
                </Text>
                <View style={{ width: "95%", gap: 12 }}>
                  <Input
                    value={nome}
                    onChangeText={setNome}
                    placeholder={"Nome do aluno Ex.:'Fernanda Kilundica'"}
                  />
                  <Input
                    value={numero}
                    keyboardType="numeric"
                    onChangeText={setNumero}
                    placeholder={"Numro do aluno"}
                  />
                </View>
                <View
                  style={{
                    width: "90%",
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
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: {
    padding: 20,
    gap: 12,
    flex: 1,
    zIndex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingRight: 16,
  },
  title: { flex: 1, ...styles.subtitulo },
  subtitle: styles.subtitulo,
  list: {
    backgroundColor: colors.slate[200],
    gap: 12,
    paddingVertical: 12,
    borderRadius: 4,
  },
  seperator: {
    flex: 1,
    height: 0.5,
    backgroundColor: colors.slate[700],
    marginLeft: 42,
  },
  Modal: {
    flex: 1,
    height,
    width,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 12,
  },
  bottomSheet: {
    width: "100%",
    height: "100%",
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 13,
  },
  titleModal: {
    fontSize: 25,
    fontWeight: "600",
    textAlign: "center",
  },

  cardModal: {
    backgroundColor: colors.slate[100],
    padding: 10,
    width: width * 0.92,
    height: height * 0.3,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 14,
    elevation: 0,
  },
});
