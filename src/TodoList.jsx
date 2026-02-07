import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function TodoList(){
    let [todos, setTodos] = useState([{task: "sample task", id: uuidv4(), isDone: false}]);
    let [newTodo, setNewTodo] = useState("");

    function addNewTask(){
        setTodos([...todos, {task: newTodo, id: uuidv4(), isDone: false}]);
        setNewTodo("");
    };
    let updateTodoTask = (event)=>{
        setNewTodo(event.target.value);
    };
    let deleteTodoTask = (id)=>{
        setTodos((prevTodo)=>todos.filter((prevTodo)=> prevTodo.id != id));
    };
    let updateAllTask = ()=>{
        setTodos((prevTodo)=>
            prevTodo.map((todo)=>{
            return{
                ...todo,
                task: todo.task.toUpperCase()
            };
        }));
    };
    let updateOneTask = (id)=>{
        setTodos(
            todos.map((todo)=>{
                if(todo.id == id){
                    return{
                        ...todo,
                        task: todo.task.toUpperCase(),
                    };
                }else{
                    return todo;
                }
            })
        )
    };
    let markTaskDone = (id)=>{
        setTodos(
            todos.map((todo)=>{
                if(todo.id === id){
                    return{
                        ...todo,
                        isDone : !todo.isDone
                    }
                }else{
                    return todo;
                }
            })
        )
    }
    return(
        <div>
            <input value={newTodo} onChange={updateTodoTask} placeholder="Enter your taks"/> &nbsp;&nbsp;&nbsp;
            <button onClick={addNewTask} style={{backgroundColor:'#fdfd58', width:'150px'}}>Add Task</button>
            <br></br>
            <br></br>
            <h4>Tasks Todo</h4>
            <ul>
                {todos.map((todo)=>(
                    <li key={todo.id}>
                        <span style={{textDecoration: todo.isDone ? 'line-through' : 'none'}}>{todo.task}&nbsp;&nbsp;&nbsp;</span>
                        <button onClick={()=>deleteTodoTask(todo.id)} style={{backgroundColor:'#ff6898', color:'white', width:'150px'}}>Delete</button>&nbsp;&nbsp;&nbsp;
                        <button onClick={()=>updateOneTask(todo.id)} style={{backgroundColor:'#13affd', color:'white', width:'150px'}}>Update One</button>&nbsp;&nbsp;&nbsp;
                        <button onClick={()=>markTaskDone(todo.id)} style={{backgroundColor:'#25ff79', color:'white', width:'150px'}}>Mark as Done</button>
                        <br></br>&nbsp;&nbsp;&nbsp;
                    </li>
                ))}
                <button onClick={updateAllTask} style={{backgroundColor:'#d21875', color:'white', width:'150px'}}>Update All</button>
            </ul>
        </div>
    );
}