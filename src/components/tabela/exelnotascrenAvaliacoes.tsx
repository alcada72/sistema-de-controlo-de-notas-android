import {
  AlunoComNotasAvalia,
  avaliacoes,
  AvaliaTurmaCompleta,
  useAvaliacoesDatabase,
} from "@/services/database/useAvaliacoes";
import { colors } from "@/styles/colors";
import React, { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, TextInput, View } from "react-native";
import HeaderTableAval from "../ui/headerTableAval";
import Loading from "../ui/loading";
import { styles } from "./style";

type Props = {
  turmaId: number;
};

const debounceMap = new Map<string, ReturnType<typeof setTimeout>>();

export default function ExcelNotasScreenAvaliacoes({ turmaId }: Props) {
  const [alunos, setAlunos] = useState<AvaliaTurmaCompleta>({
    turma_id: turmaId,
    turma_nome: "",
    classe: "",
    alunos: [],
  });

  const [isloading, setIsLoading] = useState(true);
  const { getTurmaCompleta, updateAvaliacao } = useAvaliacoesDatabase();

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
      await updateAvaliacao(alunoId, trimestre, {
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

          <HeaderTableAval trimestre={1} />
          <HeaderTableAval trimestre={2} />
          <HeaderTableAval trimestre={3} />
        </View>

        <FlatList
          data={alunos.alunos}
          keyExtractor={(item) => item.aluno_id.toString()}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View
                style={[
                  styles.seperatorCell,
                  {
                    borderRightWidth: 0.5,
                    borderWidth: 0,
                    borderColor: colors.slate[700],
                  },
                ]}
              >
                <Text
                  numberOfLines={1}
                  allowFontScaling={false}
                  style={[styles.cell, styles.colNum]}
                >
                  {item.numero}
                </Text>
              </View>

              <View
                style={[
                  styles.seperatorCell,
                  {
                    borderRightWidth: 0.5,
                    borderWidth: 0,
                    borderColor: colors.slate[700],
                  },
                ]}
              >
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
  item: AlunoComNotasAvalia,
  trimestre: number,
  handleUpdate: any,
  setAlunos: React.Dispatch<React.SetStateAction<AvaliaTurmaCompleta>>
) {
  const t = item.notas.find((n) => n.trimestre === trimestre) ?? {
    trimestre,
    avc1: null,
    avc2: null,
    avc3: null,
    avc4: null,
  };

  // Calcula MT como média simples
  const mt =
    [t.avc1, t.avc2, t.avc3, t.avc4]
      .map((v) => v ?? 0)
      .reduce((acc, v) => acc + v, 0) / 4;

  const handleChange = (
    field: keyof Omit<avaliacoes, "aluno_id">,
    value: string
  ) => {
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
        style={[styles.input, { color: (t?.avc1 ?? 0) >= 10 ? "blue" : "red" }]}
        keyboardType="numeric"
        value={t.avc1?.toString() || ""}
        onChangeText={(v) => handleChange("avc1", v)}
      />
      <TextInput
        style={[styles.input, { color: (t?.avc2 ?? 0) >= 10 ? "blue" : "red" }]}
        keyboardType="numeric"
        value={t.avc2?.toString() || ""}
        onChangeText={(v) => handleChange("avc2", v)}
      />
      <TextInput
        style={[styles.input, { color: (t?.avc3 ?? 0) >= 10 ? "blue" : "red" }]}
        keyboardType="numeric"
        value={t.avc3?.toString() || ""}
        onChangeText={(v) => handleChange("avc3", v)}
      />
      <TextInput
        style={[styles.input, { color: (t?.avc4 ?? 0) >= 10 ? "blue" : "red" }]}
        keyboardType="numeric"
        value={t.avc4?.toString() || ""}
        onChangeText={(v) => handleChange("avc4", v)}
      />
      {/*       <TextInput
        value={mt.toFixed(1)}
        editable={false}
        style={[styles.input, { color: mt >= 10 ? "blue" : "red" }]}
      /> */}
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
