import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./src/config/database.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "https://srcaio.com"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

// read users
app.get("/api/users", async (req, res) => {
  try {
    const [users] = await pool.execute(
      "SELECT id, name, email FROM users ORDER BY id DESC",
    );

    res.status(200).json(users);
  } catch (error) {
    console.error("Erro ao buscar usuários:", error.message);
    res.status(500).json({
      message: "Erro ao buscar usuários.",
    });
  }
});

// add users
app.post("/api/users", async (req, res) => {
  const { name, email } = req.body;

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";

  if (!cleanName || !cleanEmail) {
    return res.status(400).json({
      message: "Nome e email são obrigatórios.",
    });
  }

  try {
    const [result] = await pool.execute(
      "INSERT INTO users (name, email) VALUES (?, ?)",
      [name.trim(), email.trim()],
    );

    res.status(201).json({
      id: result.insertId,
      name: name.trim(),
      email: email.trim(),
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Este email já está cadastrado.",
      });
    }

    console.error("Erro ao cadastrar usuário:", error.message);

    res.status(500).json({
      message: "Erro ao cadastrar usuário.",
    });
  }
});

// update users
app.put("/api/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  const cleanName = typeof name === "string" ? name.trim() : "";
  const cleanEmail = typeof email === "string" ? email.trim() : "";

  if (!cleanName || !cleanEmail) {
    return res.status(400).json({
      message: "Nome e email são obrigatórios.",
    });
  };

  try {
    const [result] = await pool.execute(
      "UPDATE users SET name = ?, email = ? WHERE id = ?",
      [cleanName, cleanEmail, id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Usuário não encontrado.",
      });
    }

    res.status(200).json({
      id: Number(id),
      name: cleanName,
      email: cleanEmail,
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Este email já está cadastrado.",
      });
    }

    console.error("Erro ao atualizar usuário:", error.message);

    res.status(500).json({
      message: "Erro ao atualizar usuário.",
    });
  }
});

// delete users
app.delete('/api/users/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.execute(
      'DELETE FROM users WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'Usuário não encontrado.'
      });
    }

    res.status(200).json({
      message: 'Usuário excluído com sucesso.'
    });
  } catch (error) {
    console.error('Erro ao excluir usuário:', error.message);

    res.status(500).json({
      message: 'Erro ao excluir usuário.'
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
