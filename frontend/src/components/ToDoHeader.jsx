import styles from './ToDoHeader.module.css'
import { useContext } from 'react'
import UserContext from '../context/UserContext'

export default function ToDoHeader (){

    const {setTask, setDificulty, setSent, sent, task, dificulty} = useContext(UserContext)

    function handleAddTask(){
        if(!task || !dificulty){
            return
        }
        setSent(!sent)
    }

    return(
        <>
            <h2 className={styles.title}>Lista de Tarefas</h2>
            <div className={styles.addContainer}>

                <input type="text" className={styles.input} 
                placeholder='Digite uma tarefa'
                onChange={(e) => setTask(e.target.value)}
                value={task}
                />

                <input type="number" className={styles.dificuldadeInput} 
                placeholder='Digite a dificuldade'
                onChange={(e) => setDificulty(Number(e.target.value))}
                value={dificulty || ''}
                />

                <button className={styles.button} onClick={handleAddTask}>Adicionar</button>
            </div>
        </>
    )
}