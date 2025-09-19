import express from "express"
import cors from "cors"
import { prisma } from "./utils/prisma.js"

const app = express()

app.use(cors({
  origin: "http://localhost:5173"
}))

app.use(express.json()) 


app.get("/tarefas", async (req, res) => {
  const tarefas = await prisma.Tasks.findMany()
  res.json(tarefas)
})

app.post("/tarefas", async (req, res) => {
  try {
    const { task, dificulty } = req.body

    if (!task || !dificulty) {
      return res.status(400).json({ error: "Campos task e dificulty são obrigatórios" })
    }

    const novaTarefa = await prisma.Tasks.create({
      data: {
        task,
        dificulty
      }
    })

    res.status(201).json(novaTarefa)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Erro ao criar tarefa" })
  }
})


app.delete("/tarefas/:id", async (req, res) => {
  try {
    const { id } = req.params

    const deletedTarefa = await prisma.Tasks.delete({
      where: { id: id } 
    })

    res.json(deletedTarefa)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Erro ao deletar tarefa" })
  }
})



app.listen(3000, () => {
  console.log("🚀 Backend rodando em http://localhost:3000")
})
