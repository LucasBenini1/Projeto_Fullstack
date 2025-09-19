import { useContext, useEffect, useState } from "react"
import styles from './ToDoList.module.css'
import UserContext from "../context/UserContext"

export default function ToDoList (){
  const [dados, setDados] = useState([])
  const {task, dificulty, setTask, setDificulty, sent, setSent} = useContext(UserContext)

  useEffect(() => {
    async function buscaTasks(){
      try {
        const response = await fetch('http://localhost:3000/tarefas')
        const data = await response.json()
        setDados(data)
      } catch(e){
        console.error(e)
      }
    }
    buscaTasks()
  }, [])

  useEffect(() => {
    async function enviaDados(){
      try {
        const response = await fetch('http://localhost:3000/tarefas', {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ task, dificulty })
        })
        const data = await response.json()
        console.log("Tarefa criada:", data)

        setDados((prev) => [...prev, data])

        setTask("")
        setDificulty()
      } catch(e) {
        console.error(e)
      } finally {
        setSent(false) 
      }
    }

    if(sent){
      enviaDados()
    }
  }, [sent])


    function deletarTarefa(id){
        const response = fetch(`http://localhost:3000/tarefas/${id}`, {
            method: "DELETE"
        })
        setDados(dados.filter((item) => item.id !== id))
        console.log(response)
    }

  return(
    <>
      {dados.length === 0 ? <p className={styles.noTasks}>Nenhuma tarefa registrada</p> : dados.map((item, index) => (
        <div key={index} className={styles.container}>
          <div className={styles.insideContainer}>
            <h4>{item.task}</h4>
            <p>{item.dificulty}</p>
          </div>
          <button onClick={() => deletarTarefa(item.id)} className={styles.button}>Deletar</button>
        </div>
      ))}
    </>
  )
}
