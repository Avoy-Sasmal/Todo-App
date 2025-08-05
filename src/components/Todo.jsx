 import React, { useRef, useState ,useEffect} from 'react'
import "./CSS/Todo.css"
import Todoitems from './Todoitems';

let count = 0 ;

const Todo = () => {

  const [todos,setTodos] = useState([])
  const inputRef = useRef(null)
  const add = ()=>{
    setTodos([...todos,{no:count++,text:inputRef.current.value,display:""}]);
    console.log(`${count}tasks is added `)
    // After that clear the input field data  
    inputRef.current.value = "";
    localStorage.setItem("todos_count",count)
  }

  // When we reload the side all is deleted fixed this using use effect 
  useEffect(()=>{
    setTimeout(()=>{
    console.log(todos);
    localStorage.setItem("todos", JSON.stringify(todos));
    },100)
  },[todos])

  // when the page is reloaded we get the data from our local storage and use the varible 
  useEffect(()=>{
    setTodos(JSON.parse(localStorage.getItem("todos")))
    count = localStorage.getItem("todos_count")
  },[])


  return (
    <div className="todo">
      <div className="todo-header">To-Do-List</div>
      <div className="todo-add">
        <input ref ={inputRef} type="text" placeholder='Add Your Task' className='todo-input' />
        <div onClick={()=>{
          add()
        }} className="todo-add-btn">Add</div>
      </div>
      <div className="todo-list">
          {todos.map((item,index)=>{
              return <Todoitems key={index} setTodos={setTodos} no = {item.no} display={item.display} text={item.text}/>
          })}
      </div>
    </div>
  )
}

export default Todo
