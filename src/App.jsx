import { useState } from "react";
import TaskForm from "./TaskForm.jsx";
import TaskList from "./TaskList.jsx";

function App() {
  const [tasks, setTasks] = useState(["Изучить React"])

  function addTasks(text) {
    setTasks([...tasks, text]);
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
