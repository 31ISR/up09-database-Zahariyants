const express = require("express")
const db = require("../db")

const router = express.Router()

router.get('/', (req, res) => {
  res.json({ message: "Successful request" })
})

router.get("/", (req, res) => {
  const tasks = db.prepare("SELECT * FROM tasks ORDER BY project_id").all()
  res.json(tasks)
})

router.post("/", (req, res) => {
  const title = String(req.body?.title ?? "").trim()
  if (!title) {
    return res.status(400).json({error: "title обязателен"})
  }

  const project_id = Number(req.body?.id)
})

  if (!Number.isInteger(project_id) || project_id <= 0) {
    return res.status(400).json({error: "id должно быть целым положительным числом"})
  }

  const project = db.prepare("SELECT * FROM project WHERE id = ?").get(project_id)

  if (!project) {
    return res.status(404).json({error: "Проект не найден"})
}

const result = db.prepare("INSERT INTO projects (title, project_id) values (?, ?)").run(title, project_id)

const tasks = db.prepare("INSERT INTO projects (title, projects_id)")

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({error: "id должно быть целым положительным числом"})
  }

  const results = db.prepare("DELETE FROM tasks WHERE id = ?").run(id)

  if (results.changes === 0) {
    return res.status(404).json({error: "Проект не найден"})
  }

  res.status(204).end()
})

router.patch("/:id", (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({error: "id должно быть целым положительным числом"})
  }
})

module.exports = router