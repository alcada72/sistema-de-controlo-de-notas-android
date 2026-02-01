import { useSQLiteContext } from "expo-sqlite";

export type Turmas = {
  id: number;
  nome: string;
  classe: string;
  professor_id: number;
  lectivo: string;
};

export type Nota = {
  trimestre: number;
  mac: number | null;
  cpp: number | null;
  ct: number | null;
  obs: string | null;
};

export type AlunoComNotas = {
  aluno_id: number;
  nome: string;
  numero: number;
  notas: Nota[]; // sempre 3 trimestres
};

export type TurmaCompleta = {
  turma_id: number;
  turma_nome: string;
  classe: string;
  alunos: AlunoComNotas[];
};

export function useTurmasDataBase() {
  const db = useSQLiteContext();

  // -------------------------------------------
  // CREATE TURMA
  // -------------------------------------------
  async function create(data: Omit<Turmas, "id">) {
    const statement = await db.prepareAsync(`
      INSERT INTO turmas (nome, classe, professor_id,lectivo)
      VALUES ($nome, $classe, $professor_id, $lectivo)
    `);

    try {
      const result = await statement.executeAsync({
        $nome: data.nome,
        $classe: data.classe,
        $professor_id: data.professor_id,
        $lectivo: data.lectivo,
      });
      if (result) {
        return { id: result.lastInsertRowId };
      }
    } catch (error) {
      throw error;
    } finally {
      await statement.finalizeAsync();
    }
  }

  // -------------------------------------------
  // GET TURMA BY ID
  // -------------------------------------------
  async function getTurmaById(id: number) {
    return await db.getFirstAsync<Turmas>(`SELECT * FROM turmas WHERE id = ?`, [
      id,
    ]);
  }
  // -------------------------------------------
  // GET PROFESSOR BY ID
  // -------------------------------------------
  async function getTurmaByProfessorId(id: number) {
    return await db.getAllSync<Turmas>(`SELECT * FROM turmas WHERE professor_id = ?`, [
      id,
    ]);
  }

  // -------------------------------------------
  // UPDATE TURMA
  // -------------------------------------------
  async function updateTurma(
    id: number,
    data: Partial<Omit<Turmas, "id">>
  ) {
    const fields = Object.keys(data);
    if (fields.length === 0) return;

    const setString = fields.map((f) => `${f} = ?`).join(", ");
    const values = Object.values(data);

    await db.runAsync(`UPDATE turmas SET ${setString} WHERE id = ?`, [
      ...values,
      id,
    ]);

    return await getTurmaById(id);
  }


  async function getTurmaCompleta(turmaId: number): Promise<TurmaCompleta> {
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
      mac: number | null;
      cpp: number | null;
      ct: number | null;
      obs: string | null;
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
        n.mac, n.cpp, n.ct, n.obs
      FROM turmas t
      JOIN alunos a ON a.turma_id = t.id
      LEFT JOIN notas n ON n.aluno_id = a.id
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
    const alunos = new Map<number, AlunoComNotas>();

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
          mac: r.mac,
          cpp: r.cpp,
          ct: r.ct,
          obs: r.obs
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
            mac: null,
            cpp: null,
            ct: null,
            obs: null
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
          INSERT INTO notas (aluno_id, trimestre, mac, cpp, ct, obs)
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

  // -------------------------------------------
  // DELETE durmas
  // -------------------------------------------
  async function deleteTurma(id: number) {
    await db.runAsync(`DELETE FROM turmas WHERE id = ?`, [id]);
  }


  return {
    create,
    getTurmaById,
    updateTurma,
    getTurmaByProfessorId,
    getTurmaCompleta,
    deleteTurma
  };
}
