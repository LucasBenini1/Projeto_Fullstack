import { useState } from 'react';
import './App.css';
import ToDoHeader from './components/ToDoHeader';
import ToDoList from './components/ToDoList';
import UserContext from './context/UserContext';

function App() {
    const [task, setTask] = useState("")
    const [dificulty, setDificulty] = useState()
    const [sent, setSent] = useState(false)


  return (
    <>  
      <div className='container'>
        <UserContext value={{setDificulty, setTask, task, dificulty, setSent, sent}}>
          <ToDoHeader/>
          <ToDoList />
        </UserContext>
      </div>
    </>
  );
}

export default App;