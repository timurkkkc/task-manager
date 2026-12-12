function TaskList(props){
    console.log(props.tasks);
    return(
        <div>
            {props.tasks.map(function(item){
                return <p key={item}>{item}</p>
            })}
        </div>
    )
}

export default TaskList