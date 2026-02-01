import { useAlunosDataBase } from "@/services/database/useAlunosDatabase";
import { useTurmasDataBase } from "@/services/database/useTurmaDatabase";
import { getId } from "@/utils/auth";
import React, { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import ToatalRow from "../totalRow";
import { s } from "./style";

export default function ToatalRowList() {
  const [AlunosLength, setAlunosLength] = useState(0);
  const [turmasLength, setturmasLength] = useState(0);
  const alunosDtabase = useAlunosDataBase();
  const turmasDatebase = useTurmasDataBase();

  const handleGetData = async () => {
    const id = await getId();
    if (!id) {
      return;
    }

    try {
      const [alunos, turma] = await Promise.all([
        alunosDtabase.getAllAlunos(),
        turmasDatebase.getTurmaByProfessorId(Number(id)),
      ]);
      setAlunosLength(alunos.length);
      setturmasLength(turma.length);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleGetData();
  }, []);

  return (
    <View style={s.container}>
      <ScrollView
        horizontal
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
      >
        <ToatalRow
          data={{
            id: AlunosLength.toLocaleString(),
            title: "Total de estudantes",
          }}
        />
        <ToatalRow
          data={{ id: turmasLength.toLocaleString(), title: "Total de turmas" }}
        />
      </ScrollView>
    </View>
  );
}
