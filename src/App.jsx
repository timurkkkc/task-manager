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

  function toggleTask(id){
    const updateTasks = tasks.map(function(item){
      if(item.id === id){
        return {...item, completed: !item.completed}
      }
      return item;
    })
    setTasks(updateTasks)
  }

  function deleteTasks(id){
    let result = tasks.filter(function(item){
      return item.id !== id
    })

    setTasks(result)
  }

  return (
    <div>
      <h1>Мои задачи</h1>
      <TaskForm onAdd = {addTasks}/>
      <TaskList tasks={tasks} onToggle = {toggleTask} onDelete = {deleteTasks}/>
    </div>
  )
}

export default App
