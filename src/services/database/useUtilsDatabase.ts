import { useSQLiteContext } from "expo-sqlite";
export type searchType = {
  id: number,
  nome: string;
  nome_turma: string;
  numero: number;
  turma_id: number
};

export function useUtilsDatabase() {
  const db = useSQLiteContext()


  async function searchAluno(q: string) {
    try {
      const query = `SELECT alunos.id, alunos.nome, 
                    alunos.numero,alunos.turma_id, t.nome AS nome_turma
                    FROM alunos
                    INNER JOIN turmas t ON t.id = alunos.turma_id
                    WHERE alunos.nome LIKE ?
                    ORDER BY alunos.nome;
                    `
      const result = await db.getAllAsync<searchType>(query, `%${q}%`)
      return result
    } catch (error) {
      throw error
    }
  }
  return { searchAluno }
}