import { useSQLiteContext } from "expo-sqlite";

export type Nota = {
  aluno_id: number;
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

export function useNotasDataBase() {
  const db = useSQLiteContext();

  // -------------------------------------------
  // CREATE Notas
  // -------------------------------------------
  async function create(data: Nota) {
    const statement = await db.prepareAsync(`
      INSERT INTO notas (aluno_id, trimestre, mac, cpp, ct, obs)
      VALUES ($aluno_id, $trimestre, $mac, $cpp, $ct, $obs)
    `);

    try {
      const result = await statement.executeAsync({
        $aluno_id: data.aluno_id,
        $trimestre: data.trimestre,
        $mac: data.mac,
        $cpp: data.cpp,
        $ct: data.aluno_id,
        $obs: data.obs
      });
      if (result) {
        return { id: result.lastInsertRowId };
      }
    } catch (error) {
      throw error
    } finally {
      await statement.finalizeAsync();
    }
  }


  // -------------------------------------------
  // GET PROFESSOR BY ID
  // -------------------------------------------
  async function getNotaByalunoId() {
    try {
      return await db.getAllAsync<Nota>(
        `SELECT * FROM notas`
      );
    } catch (error) {
      throw error;
    }

  }

  // ---------------------------------------------------------------------
  // 🔥 Atualizar qualquer campo da nota
  // ---------------------------------------------------------------------
  async function updateNota(
    alunoId: number,
    trimestre: number,
    fields: { [key: string]: any }
  ) {
    const keys = Object.keys(fields);
    const values = Object.values(fields);

    const setClause = keys.map((k) => `${k} = ?`).join(", ");

    return await db.runAsync(
      `UPDATE notas SET ${setClause} WHERE aluno_id = ? AND trimestre = ?`,
      [...values, alunoId, trimestre]
    );


  }


  return {
    create,
    getNotaByalunoId,
    updateNota,
  };
}
