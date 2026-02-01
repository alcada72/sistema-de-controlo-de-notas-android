import { useSQLiteContext } from "expo-sqlite";

export type aluno = {
  id: number;
  nome: string;
  numero: number;
  turmaId: number;
};

export function useAlunosDataBase() {
  const db = useSQLiteContext();

  // -------------------------------------------
  // CREATE ALUNOS
  // -------------------------------------------
  async function create(data: Omit<aluno, "id">) {
    const statement = await db.prepareAsync(`
      INSERT INTO alunos (nome, numero, turma_id)
      VALUES ($nome, $numero, $turma_id)
    `);

    try {
      const result = await statement.executeAsync({
        $nome: data.nome,
        $numero: data.numero,
        $turma_id: data.turmaId,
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
  
  async function getAllAlunos() {
    return await db.getAllAsync<aluno>('SELECT * FROM alunos')
  }


  // -------------------------------------------
  // GET PROFESSOR BY ID
  // -------------------------------------------
  async function getAlunoById(id: number) {
    return await db.getFirstAsync<aluno>(
      `SELECT * FROM alunos WHERE id = ?`,
      [id]
    );
  }

  // -------------------------------------------
  // UPDATE PROFESSOR
  // -------------------------------------------
  async function updateProfessor(
    id: number,
    data: Partial<Omit<aluno, "id">>
  ) {
    const fields = Object.keys(data);
    if (fields.length === 0) return;

    const setString = fields.map((f) => `${f} = ?`).join(", ");
    const values = Object.values(data);

    await db.runAsync(
      `UPDATE professor SET ${setString} WHERE id = ?`,
      [...values, id]
    );

    return await getAlunoById(id);
  }

  // -------------------------------------------
  // DELETE PROFESSOR
  // -------------------------------------------
  async function deleteProfessor(id: number) {
    await db.runAsync(`DELETE FROM professor WHERE id = ?`, [id]);
  }

  return {
    create,
    getAlunoById,
    updateProfessor,
    deleteProfessor,
    getAllAlunos
  };
}
