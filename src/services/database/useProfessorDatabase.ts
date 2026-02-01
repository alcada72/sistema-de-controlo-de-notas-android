import { useSQLiteContext } from "expo-sqlite";

export type Professor = {
  id: number;
  nome: string;
  email: string;
  senha: string;
};

export function useProfessorDataBase() {
  const db = useSQLiteContext();

  // -------------------------------------------
  // CREATE PROFESSOR
  // -------------------------------------------
  async function create(data: Omit<Professor, "id">) {
    const statement = await db.prepareAsync(`
      INSERT INTO professor (nome, email, senha)
      VALUES ($nome, $email, $senha)
    `);

    try {
      const result = await statement.executeAsync({
        $nome: data.nome,
        $email: data.email,
        $senha: data.senha,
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
  // LOGIN PROFESSOR
  // -------------------------------------------
  async function loginProfessor(senha: string) {
    const professor = await db.getFirstAsync<Professor>(
      `SELECT * FROM professor WHERE senha = ?`,
      [senha]
    );

    if (!professor) return null;

    // Comparação simples; ideal é hash de senha
    if (professor.senha !== senha) return null;

    return professor;
  }

  // -------------------------------------------
  // GET PROFESSOR BY ID
  // -------------------------------------------
  async function getProfessorById(id: number) {
    return await db.getFirstAsync<Professor>(
      `SELECT * FROM professor WHERE id = ?`,
      [id]
    );
  }

  // -------------------------------------------
  // UPDATE PROFESSOR
  // -------------------------------------------
  async function updateProfessor(
    id: number,
    data: Partial<Omit<Professor, "id">>
  ) {
    const fields = Object.keys(data);
    if (fields.length === 0) return;

    const setString = fields.map((f) => `${f} = ?`).join(", ");
    const values = Object.values(data);

    await db.runAsync(
      `UPDATE professor SET ${setString} WHERE id = ?`,
      [...values, id]
    );

    return await getProfessorById(id);
  }

  // -------------------------------------------
  // DELETE PROFESSOR
  // -------------------------------------------
  async function deleteProfessor(id: number) {
    await db.runAsync(`DELETE FROM professor WHERE id = ?`, [id]);
  }

  return {
    create,
    loginProfessor,
    getProfessorById,
    updateProfessor,
    deleteProfessor,
  };
}
