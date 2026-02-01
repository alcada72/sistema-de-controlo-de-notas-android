import { useSQLiteContext } from "expo-sqlite";
export type Turmas = {
  id: number;
  nome: string;
  classe: string;
  professor_id: number;
  lectivo: string;
};

export type avaliacoes = {
  trimestre: number;
  avc1: number | null;
  avc2: number | null;
  avc3: number | null;
  avc4: number | null;
};

export type AlunoComNotasAvalia = {
  aluno_id: number;
  nome: string;
  numero: number;
  notas: avaliacoes[]; // sempre 3 trimestres
};

export type AvaliaTurmaCompleta = {
  turma_id: number;
  turma_nome: string;
  classe: string;
  alunos: AlunoComNotasAvalia[];
};

export function useAvaliacoesDatabase() {
  const db = useSQLiteContext()



  async function getTurmaCompleta(turmaId: number): Promise<AvaliaTurmaCompleta> {
    // ---------------------------------------------------------------
    // 1. Buscar tudo de uma vez (super eficiente)
    // ---------------------------------------------------------------
    const rows = await db.getAllAsync<{
      turma_id: number;
      turma_nome: string;
      classe: string;
      aluno_id: number;
      aluno_nome: string;
      numero: number;
      trimestre: number | null;
      avc1: number | null;
      avc2: number | null;
      avc3: number | null;
      avc4: number | null;
    }>(
      `
        SELECT 
          t.id AS turma_id,
          t.nome AS turma_nome,
          t.classe,
          a.id AS aluno_id,
          a.nome AS aluno_nome,
          a.numero,
          n.trimestre,
          n.avc1, n.avc2, n.avc3, n.avc4
        FROM turmas t
        JOIN alunos a ON a.turma_id = t.id
        LEFT JOIN avaliacoes n ON n.aluno_id = a.id
        WHERE t.id = ?
        ORDER BY a.numero, n.trimestre;
      `,
      [turmaId]
    );

    if (rows.length === 0) {
      throw new Error("Turma não encontrada ou sem alunos.");
    }

    // ---------------------------------------------------------------
    // 2. Agrupar alunos rapidamente
    // ---------------------------------------------------------------
    const alunos = new Map<number, AlunoComNotasAvalia>();

    for (const r of rows) {
      if (!alunos.has(r.aluno_id)) {
        alunos.set(r.aluno_id, {
          aluno_id: r.aluno_id,
          nome: r.aluno_nome,
          numero: r.numero,
          notas: []
        });
      }

      if (r.trimestre != null) {
        alunos.get(r.aluno_id)!.notas.push({
          trimestre: r.trimestre,
          avc1: r.avc1,
          avc2: r.avc2,
          avc3: r.avc3,
          avc4: r.avc4
        });
      }
    }

    // ---------------------------------------------------------------
    // 3. Criar trimestres faltantes **em batch** (muito mais rápido!)
    // ---------------------------------------------------------------
    const inserts: any[] = [];

    for (const aluno of alunos.values()) {
      const existentes = aluno.notas.map(n => n.trimestre);

      for (let t = 1; t <= 3; t++) {
        if (!existentes.includes(t)) {
          aluno.notas.push({
            trimestre: t,
            avc1: null,
            avc2: null,
            avc3: null,
            avc4: null
          });

          inserts.push([aluno.aluno_id, t]);
        }
      }

      aluno.notas.sort((a, b) => a.trimestre - b.trimestre);
    }

    // ---------------------------------------------------------------
    // 4. Executar INSERTS em massa (1 transação = 30x mais rápido)
    // ---------------------------------------------------------------
    if (inserts.length > 0) {
      await db.runAsync("BEGIN TRANSACTION");

      for (const [alunoId, trimestre] of inserts) {
        await db.runAsync(
          `
            INSERT INTO avaliacoes (aluno_id, trimestre, avc1, avc2, avc3, avc4)
            VALUES (?, ?, NULL, NULL, NULL, NULL)
          `,
          [alunoId, trimestre]
        );
      }

      await db.runAsync("COMMIT");
    }
    // ---------------------------------------------------------------
    // 5. Retorno final limpo
    // ---------------------------------------------------------------
    const first = rows[0];
    return {
      turma_id: first.turma_id,
      turma_nome: first.turma_nome,
      classe: first.classe,
      alunos: Array.from(alunos.values())
    };
  }

  // ---------------------------------------------------------------------
  // 🔥 Atualizar qualquer campo da nota
  // ---------------------------------------------------------------------
  async function updateAvaliacao(
    alunoId: number,
    trimestre: number,
    fields: { [key: string]: any }
  ) {
    const keys = Object.keys(fields);
    const values = Object.values(fields);

    const setClause = keys.map((k) => `${k} = ?`).join(", ");

    return await db.runAsync(
      `UPDATE avaliacoes SET ${setClause} WHERE aluno_id = ? AND trimestre = ?`,
      [...values, alunoId, trimestre]
    );


  }




  return { getTurmaCompleta, updateAvaliacao }

}