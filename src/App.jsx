import { useState } from "react";
import TaskForm from "./TaskForm.jsx";
import TaskList from "./TaskList.jsx";

function App() {
  const [tasks, setTasks] = useState([{
    id: 1,
    title: "Изучить React",
    completed: false
  }])

  function addTasks(text) {
    let newTasks = {
      title: text,
      completed: false,
      id: crypto.randomUUID()
    }
    setTasks([...tasks, newTasks]);
  }
  return (
    <div>
      <h1>Мои задачи</h1>
      <TaskForm onAdd = {addTasks}/>
      <TaskList tasks={tasks} />
    </div>
  )
}

export default App
