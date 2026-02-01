import { Nota, useNotasDataBase } from "@/services/database/UseNotasDatabase";
import {
  AlunoComNotas,
  TurmaCompleta,
  useTurmasDataBase,
} from "@/services/database/useTurmaDatabase";
import { colors } from "@/styles/colors";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  Text,
  TextInput,
  View
} from "react-native";
import Loading from "../ui/loading";
import { styles } from "./style";


type Props = {
  turmaId: number;
};

export default function ExcelNotasScreen({ turmaId }: Props) {
  const [alunos, setAlunos] = useState<TurmaCompleta>({
    turma_id: turmaId,
    turma_nome: "",
    classe: "",
    alunos: [],
  });

  const [isloading, setIsLoading] = useState(true);
  const [macfield, setMacfield] = useState("");
  const [cppfield, setCppfield] = useState("");
  const [ctfield, setCtfield] = useState("");
  const [obsfield, setObsfield] = useState("");
  const { getTurmaCompleta } = useTurmasDataBase();
  const NotasDatabase = useNotasDataBase();

  async function loadData() {
    try {
      setIsLoading(true);
      const data = await getTurmaCompleta(turmaId);
      console.log("dADOS DA TURMA", data);
      for (const key of data.alunos) {
        console.log("Notas DA TURMA aaaaa", key.notas);
      }
      setAlunos(data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleUpdate(
    alunoId: number,
    trimestre: number,
    field: string,
    value: string
  ) {
    try {
      const notas = await NotasDatabase.updateNota(alunoId, trimestre, {
        [field]: Number(value),
      });
      const aluno_id = await NotasDatabase.getNotaByalunoId();
      console.log("Retorno das notas", notas, "Notas do aluno", aluno_id);
      /*  loadData(); */
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    loadData();
  }, [turmaId]);

  return (
    <ScrollView horizontal style={{ flex: 1, paddingBottom: 50 }}>
      <View style={styles.table}>
        <View style={styles.headerRow}>
          <View style={styles.seperatorCell}>
            <Text
              allowFontScaling={false}
              style={[styles.header, styles.colNum]}
            >
              Nº
            </Text>
          </View>
          <View style={styles.seperatorCell}>
            <Text
              allowFontScaling={false}
              style={[styles.header, styles.colAluno]}
            >
              Nome do Aluno
            </Text>
          </View>

          <View style={[styles.seperatorCell, { flexDirection: "column" }]}>
            <Text allowFontScaling={false} style={[styles.headerTrim]}>
              1º Trimestre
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

          <View style={[styles.seperatorCell, { flexDirection: "column" }]}>
            <Text allowFontScaling={false} style={[styles.headerTrim]}>
              2º Trimestre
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

          <View style={[styles.seperatorCell, { flexDirection: "column" }]}>
            <Text allowFontScaling={false} style={[styles.headerTrim]}>
              3º Trimestre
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

          <View style={styles.seperatorCell}>
            <Text
              style={[
                styles.input,
                styles.seperatorCell,
                {
                  width: 150,
                  fontSize: 18,
                  flex: 1,
                  textAlign: "center",
                  textAlignVertical: "center",
                  color: colors.slate[100],
                },
              ]}
            >
              OBS
            </Text>
          </View>
        </View>

        <FlatList
          data={alunos.alunos}
          keyExtractor={(item) => item.aluno_id.toString()}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.seperatorCell}>
                <Text
                  numberOfLines={1}
                  allowFontScaling={false}
                  style={[styles.cell, styles.colNum]}
                >
                  {item.numero}
                </Text>
              </View>
              <View style={styles.seperatorCell}>
                <Text
                  numberOfLines={1}
                  allowFontScaling={false}
                  style={[styles.cell, styles.colAluno]}
                >
                  {item.nome}
                </Text>
              </View>
              <View style={styles.seperatorCell}>
                {/* --- TRIMESTRE 1 --- */}
                {renderTrimesterInputs(item, 1, handleUpdate)}
              </View>
              <View style={styles.seperatorCell}>
                {/* --- TRIMESTRE 2 --- */}
                {renderTrimesterInputs(item, 2, handleUpdate)}
              </View>
              <View style={styles.seperatorCell}>
                {/* --- TRIMESTRE 3 --- */}
                {renderTrimesterInputs(item, 3, handleUpdate)}
              </View>
              <View style={styles.seperatorCell}>
                {/* --- OBS --- */}
                <TextInput
                  style={[styles.input, { width: 150 }]}
                  allowFontScaling={false}
                  numberOfLines={1}
                  value={item.notas[0]?.obs ?? ""}
                  onChangeText={(v) => handleUpdate(item.aluno_id, 1, "obs", v)}
                  placeholder="Obs"
                />
              </View>
            </View>
          )}
        />
      </View>
      {isloading && <Loading />}
    </ScrollView>
  );
}

function renderTrimesterInputs(
  item: AlunoComNotas,
  trimestre: number,
  handleUpdate: any
) {
  const t: Omit<Nota, "aluno_id"> | undefined = item.notas.find(
    (n) => n.trimestre === trimestre
  );

  return (
    <>
      <TextInput
        numberOfLines={1}
        style={[styles.input, { color: (t?.mac ?? 0) >= 10 ? "blue" : "red" }]}
        allowFontScaling={false}
        keyboardType="numeric"
        value={t?.mac?.toString() || ""}
        onChangeText={(v) => handleUpdate(item.aluno_id, trimestre, "mac", v)}
      />
      <TextInput
        numberOfLines={1}
        allowFontScaling={false}
        style={[styles.input, { color: (t?.cpp ?? 0) >= 10 ? "blue" : "red" }]}
        keyboardType="numeric"
        value={t?.cpp?.toString() || ""}
        onChangeText={(v) => handleUpdate(item.aluno_id, trimestre, "cpp", v)}
      />
      <TextInput
        numberOfLines={1}
        allowFontScaling={false}
        style={[styles.input, { color: (t?.ct ?? 0) >= 10 ? "blue" : "red" }]}
        keyboardType="numeric"
        value={t?.ct?.toString() || ""}
        onChangeText={(v) => handleUpdate(item.aluno_id, trimestre, "ct", v)}
      />
      <TextInput
        numberOfLines={1}
        allowFontScaling={false}
        style={[styles.input, { color: (t?.ct ?? 0) >= 10 ? "blue" : "red" }]}
        keyboardType="numeric"
      />
    </>
  );
}


