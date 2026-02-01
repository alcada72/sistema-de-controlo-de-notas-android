import { useSQLiteContext } from "expo-sqlite";
export type Recentes = {
  id: number,
  tipo: string,
  valor: string,
  aberta_em: string
}
export function useRecentesDatabase() {
  const db = useSQLiteContext()

  async function create(data: Omit<Recentes, "aberta_em" | "id">) {
    const statement = await db.prepareAsync(`
      INSERT INTO recentes (tipo, valor)
      VALUES ($tipo, $valor)
      ON CONFLICT(valor) 
      DO UPDATE SET  aberta_em = CURRENT_TIMESTAMP 
    `)

    try {
      return await statement.executeAsync({
        $tipo: data.tipo,
        $valor: data.valor
      })
    } catch (error) {
      throw error
    } finally {
      statement.finalizeAsync()
    }
  }

  async function getRecetes(tipo: string) {
    try {
      return db.getAllSync<Recentes>(`
        SELECT * FROM recentes 
        WHERE tipo = ?
        ORDER BY aberta_em DESC
        LIMIT 5;
        `, [tipo]);
    } catch (error) {
      throw error
    }

  }
  async function deleteRecetes(id: number) {
    await db.runAsync(`DELETE FROM recentes WHERE id = ?`, [id]);
  }
  return { create, getRecetes, deleteRecetes }
}