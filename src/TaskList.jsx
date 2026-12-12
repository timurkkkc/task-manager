function TaskList(props){
    return(
        <div>
            {props.tasks.map(function(item){
                return (
                    <div key={item.id}>
                        <p>
                            {item.title}
                            {item.completed ? " - Выполнена" : " - Не выполнена"}
                        </p>

                        <button onClick={function(){
                            {props.onToggle(item.id)}
                        }}>Изменить статус</button>
                    </div>
                )
            })}
        </div>
    )
}

export default TaskList