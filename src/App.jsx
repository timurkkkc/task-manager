import { useState } from "react";
import { useEffect } from "react";
import TaskForm from "./TaskForm.jsx";
import TaskList from "./TaskList.jsx";

function App() {
  const [tasks, setTasks] = useState(function(){
    const savedTasks = localStorage.getItem("tasks")
    if(savedTasks !== null){
      return JSON.parse(savedTasks)
    }else{
      return []
    }
  })

  useEffect(function(){
    localStorage.setItem("tasks", JSON.stringify(tasks)); 
  }, [tasks])

  const[filter, setFilter] = useState("all")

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

  let visibleTasks = tasks;
  
  if(filter === "active"){
    visibleTasks = tasks.filter(function(item){
      return item.completed === false
    })
  }

  if(filter === "completed"){
    visibleTasks = tasks.filter(function(item){
      return item.completed === true
    })
  }

  return (
    <div>
      <h1>Мои задачи</h1>
      <TaskForm onAdd = {addTasks}/>
      <TaskList tasks={visibleTasks} onToggle = {toggleTask} onDelete = {deleteTasks}/>

      <button onClick={function(){
        setFilter("all")
      }}>Все</button>

      <button onClick={function(){
        setFilter("active")
      }}>Активные</button>

      <button onClick={function(){
        setFilter("completed")
      }}>Выполненные</button>
    </div>
  )
}

export default App
