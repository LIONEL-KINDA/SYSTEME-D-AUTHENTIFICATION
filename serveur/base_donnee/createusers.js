import connectbd from '../base_donnee/bd.js'

export default async function createUsersTable() {
  try {
    const connection = await connectbd()

    const sql = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `

    await connection.query(sql)
    console.log("Table 'users' créée ou déjà existante")

  } catch (error) {
    console.error("Erreur création table users :", error)
  }
}