import { Nota, useNotasDataBase } from "@/services/database/UseNotasDatabase";
import {
  AlunoComNotas,
  TurmaCompleta,
  useTurmasDataBase,
} from "@/services/database/useTurmaDatabase";
import { colors } from "@/styles/colors";
import React, { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, TextInput, View } from "react-native";
import HeaderTableTrimestre from "../ui/headerTableTrim";
import Loading from "../ui/loading";
import { styles } from "./style";

type Props = {
  turmaId: number;
};

const debounceMap = new Map<string, ReturnType<typeof setTimeout>>();

export default function ExcelNotasScreen({ turmaId }: Props) {
  const [alunos, setAlunos] = useState<TurmaCompleta>({
    turma_id: turmaId,
    turma_nome: "",
    classe: "",
    alunos: [],
  });

  const [isloading, setIsLoading] = useState(true);
  const { getTurmaCompleta } = useTurmasDataBase();
  const NotasDatabase = useNotasDataBase();

  async function loadData() {
    try {
      setIsLoading(true);
      const data = await getTurmaCompleta(turmaId);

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
      await NotasDatabase.updateNota(alunoId, trimestre, {
        [field]: Number(value),
      });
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
          <View
            style={[
              styles.seperatorCell,
              {
                borderWidth: 0.5,
                borderColor: colors.slate[100],
              },
            ]}
          >
            <Text
              allowFontScaling={false}
              style={[styles.header, styles.colNum]}
            >
              Nº
            </Text>
          </View>
          <View
            style={[
              styles.seperatorCell,
              {
                borderWidth: 0.5,
                borderColor: colors.slate[100],
              },
            ]}
          >
            <Text
              allowFontScaling={false}
              style={[styles.header, styles.colAluno]}
            >
              Nome do Aluno
            </Text>
          </View>
          <HeaderTableTrimestre trimestre={1} />
          <HeaderTableTrimestre trimestre={2} />
          <HeaderTableTrimestre trimestre={3} />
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
                {renderTrimesterInputs(item, 1, handleUpdate, setAlunos)}
              </View>
              <View style={styles.seperatorCell}>
                {/* --- TRIMESTRE 2 --- */}
                {renderTrimesterInputs(item, 2, handleUpdate, setAlunos)}
              </View>
              <View style={styles.seperatorCell}>
                {/* --- TRIMESTRE 3 --- */}
                {renderTrimesterInputs(item, 3, handleUpdate, setAlunos)}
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
  handleUpdate: any,
  setAlunos: React.Dispatch<React.SetStateAction<TurmaCompleta>>
) {
  const t = item.notas.find((n) => n.trimestre === trimestre) ?? {
    trimestre,
    mac: null,
    cpp: null,
    ct: null,
    obs: null,
  };

  // Calcula MT como média simples
  const mt =
    [t.mac, t.cpp, t.ct].map((v) => v ?? 0).reduce((acc, v) => acc + v, 0) / 3;

  const handleChange = (field: keyof Omit<Nota, "aluno_id">, value: string) => {
    // Atualiza estado local imediatamente
    setAlunos((prev) => {
      const newAlunos = { ...prev };
      const aluno = newAlunos.alunos.find((a) => a.aluno_id === item.aluno_id);
      if (aluno) {
        const nota = aluno.notas.find((n) => n.trimestre === trimestre);
        if (nota) {
          (nota[field] as number | null) = Number(value);
        }
      }
      return newAlunos;
    });

    // Salva com debounce
    handleChangeDebounced(item.aluno_id, trimestre, field, value, handleUpdate);
  };

  return (
    <>
      <TextInput
        style={[styles.input, { color: (t?.mac ?? 0) >= 10 ? "blue" : "red" }]}
        keyboardType="numeric"
        value={t.mac?.toString() || ""}
        onChangeText={(v) => handleChange("mac", v)}
      />
      <TextInput
        style={[styles.input, { color: (t?.cpp ?? 0) >= 10 ? "blue" : "red" }]}
        keyboardType="numeric"
        value={t.cpp?.toString() || ""}
        onChangeText={(v) => handleChange("cpp", v)}
      />
      <TextInput
        style={[styles.input, { color: (t?.ct ?? 0) >= 10 ? "blue" : "red" }]}
        keyboardType="numeric"
        value={t.ct?.toString() || ""}
        onChangeText={(v) => handleChange("ct", v)}
      />
      <TextInput
        value={mt.toFixed(1)}
        editable={false}
        style={[styles.input, { color: mt >= 10 ? "blue" : "red" }]}
      />
    </>
  );
}

function handleChangeDebounced(
  alunoId: number,
  trimestre: number,
  field: string,
  value: string,
  handleUpdate: any
) {
  const key = `${alunoId}-${trimestre}-${field}`;

  // cancela timeout anterior
  if (debounceMap.has(key)) clearTimeout(debounceMap.get(key)!);

  // cria novo timeout
  const timeout = setTimeout(() => {
    handleUpdate(alunoId, trimestre, field, value);
    debounceMap.delete(key);
  }, 1500); // 1.5s após última digitação

  debounceMap.set(key, timeout);
}
