function TaskList(props){
    return(
        <div>
            {props.tasks.map(function(item){
                return <p key={item.id}>{item.title}</p>
            })}
        </div>
    )
}

export default TaskList