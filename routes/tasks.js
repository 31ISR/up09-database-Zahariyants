const express = require("express")
const db = require("../db")

const router = express.Router()

router.get("/", (req, res) => {
    const tasks = db.prepare("SELECT * FROM tasks ORDER BY id").all()
    res.json(tasks)
})

router.post("/", (req, res) => {
    const title = String(req.body?.title ?? "").trim()
    const project_id = Number(req.body?.project_id)

    if (!title) {
        return res.status(400).json({error: "title обязателен!"})
    }

    if (!Number.isInteger(project_id) || project_id <= 0) {
        return res.status(400).json({error: "Некорректный ID!"})
    }

    const result = db
        .prepare("INSERT INTO tasks (title, project_id) VALUES (?, ?)")
        .run(title)

    const task = db
        .prepare("SELECT * FROM tasks WHERE id = ?")
        .get(result.lastInsertRowid)

    res.status(201).json(task)
})

router.get("/:id", (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({error: "id должно быть целым положительным числом"})
    }

    const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id)

    if (!task) return res.status(404).json({error: "Задание не найдено"})
    
    res.json(task)
})

router.delete("/:id", (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({error: "id должен быть положительным"})
    }

    const results = db.prepare("DELETE FROM tasks WHERE id = ?").run(id)

    if (results.changes === 0) {
        return res.status(404).json({error: "Задание не найдено"})
    }

    res.status(204).end()
})

// Получение всех задач
// Создание задачи
// Получение задачи по ID
// Удаление задачи

// Создание задачи:
// Проверяете, что юзер передал название - иначе 400
// Проверяете, что юзер передал айди проекта - иначе 400
// Проверяете, что айди проекта есть в БД - иначе 404
// Только потом создаёте запись - 201

module.exports = router