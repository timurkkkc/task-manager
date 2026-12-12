import { useState } from "react"
function TaskForm(props){
    const [text, setText] = useState("");

    function handleAdd(){
        if(text.trim() === ""){
            return;
        }
        props.onAdd(text.trim());
        setText("");
    }
    return(
        <div>
        <input
            value={text}
            onChange={function(item){
                setText(item.target.value)
            }}
        />
        <button onClick={handleAdd}>Добавить</button>
        </div>
    )
}

export default TaskForm