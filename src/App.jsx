import { useState,useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Footer from './components/Footer';

function App() {
  const [count, setCount] = useState(0)
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished,setshowFinished] = useState(true)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    let todoString=localStorage.getItem("todos")
    if(todoString){
    let todos=JSON.parse(todoString)
    setTodos(todos);
    setLoaded(true);
  }
  }, [])
  
  useEffect(() => {
    if(loaded){
    localStorage.setItem("todos", JSON.stringify(todos))
    }
  }, [todos,loaded])
  
  const toggleFinished=(parames)=>{
    setshowFinished(!showFinished)
  }
  const handleAdd=()=>{
    setTodos([...todos,{id:uuidv4(),todo, isCompleted:false}])
    setTodo("") 
  }
  const handleEdit=(e,id)=>{
    let t=todos.filter(item=>{
      return item.id===id;
    })
    setTodo(t[0].todo);
    let newTodos=todos.filter(i=>{
      return i.id!==id;
    });
    setTodos(newTodos);
  }
  const handleDelete=(e,id)=>{  
    let newTodos=todos.filter(item=>{
      return item.id!==id;
    });
    setTodos(newTodos)
  }
  const handleChange=(e)=>{
    setTodo(e.target.value)
  }
  const handleCheckbox=(e) => {
    let id=e.target.name;
    let idx=todos.findIndex(item=>{
      return item.id==id;
    })
    let newTodos=[...todos]
    newTodos[idx].isCompleted=!newTodos[idx].isCompleted;
    setTodos(newTodos);
    
  }
  
  return (
    <>
      <Navbar />
      <div className="mx-3 md:container bg-slate-400 md:mx-auto my-5 py-3 px-4 rounded-xl min-h-[80vh] md:w-1/2">
      <h1 className='font-bold text-xl text-center'>iTask- Manage your todos in one place</h1>
        <div className="add-todo my-3">
          <h2 className="font-bold text-lg">Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className='bg-white rounded-sm w-3/4' />
           <button onClick={handleAdd} disabled={todo.length<=3} className='bg-slate-800 hover:bg-slate-950 disabled:bg-slate-500 mx-3 p-2 font-bold text-sm rounded-md py-1 text-white'>Save</button>
        </div>
       
        <input onChange={toggleFinished} type="checkbox" name="" id="" checked={showFinished} />
        <span className='text-sm font-stretch-semi-expanded'>Show Completed Task. </span>
        <h2 className='font-bold text-lg'>Your Todos</h2>
        <div className="todos">
          {todos.length==0 && <div className=' py-2 mx-4 font-light'>No Todos to display.</div>}
          {todos.map(item=>{

         return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex w-full justify-between my-3">
           <input name={item.id} onChange={handleCheckbox} type="checkbox" id="" checked={item.isCompleted} className='mr-2.5'/>
            <div className={item.isCompleted?"line-through":""}>{item.todo} </div>
            <div className="button flex items-center">
              <button onClick={(e)=>{handleEdit(e,item.id)}} className='bg-slate-800 hover:bg-slate-950 mx-2 p-2 font-bold text-sm rounded-md py-1 text-white'><FaEdit /></button>
              <button onClick={(e)=>{handleDelete(e,item.id)}} className='bg-slate-800 hover:bg-slate-950 mx-1 p-2 font-bold text-sm rounded-md py-1 text-white'><MdDelete /></button>
            </div>
          </div>
          })}
        </div>
      </div>
      <Footer/>
    </>
  )
}

export default App
