import { type SQLiteDatabase } from "expo-sqlite";

export async function initializeDatabase(db: SQLiteDatabase) {
  // Professores
  db.execSync(`
    CREATE TABLE IF NOT EXISTS professor (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      senha TEXT NOT NULL
    );
  `);

  // Turmas
  db.execSync(`
    CREATE TABLE IF NOT EXISTS turmas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      classe TEXT NOT NULL,
      professor_id INTEGER NOT NULL,
      lectivo TEXT NOT NULL,
      FOREIGN KEY(professor_id) REFERENCES professor(id)
    );
  `);

  // Alunos
  db.execSync(`
    CREATE TABLE IF NOT EXISTS alunos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      numero INTEGER,
      turma_id INTEGER NOT NULL,
      FOREIGN KEY(turma_id) REFERENCES turmas(id)
    );
  `);

  // Notas
  db.execSync(`
    CREATE TABLE IF NOT EXISTS notas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      
      aluno_id INTEGER NOT NULL,
      trimestre INTEGER NOT NULL,

      mac REAL,
      cpp REAL,
      ct REAL,

      obs TEXT,

      FOREIGN KEY(aluno_id) REFERENCES alunos(id)
    );
  `);
    // Notas
  db.execSync(`
    CREATE TABLE IF NOT EXISTS avaliacoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,

      aluno_id INTEGER NOT NULL,
      trimestre INTEGER NOT NULL,

      avc1 REAL,
      avc2 REAL,
      avc3 REAL,
      avc4 REAL,

      FOREIGN KEY(aluno_id) REFERENCES alunos(id)
    );
  `);
    // Recentes
  db.execSync(`
    CREATE TABLE IF NOT EXISTS recentes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,

      tipo TEXT NOT NULL,
      valor TEXT NOT NULL UNIQUE,

      aberta_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  console.log("✔ Banco inicializado com sucesso");
}
