import { Header } from "./componets/Header"
import { Tabs } from "./componets/Tabs"
import { TodoCard } from "./componets/TodoCard"
import { TodoInput } from "./componets/TodoInput"
import { TodoList } from "./componets/TodoList"

function App() {
  const todos = [
    {input: "Hello Add yourmfirst todo!",coplete:true},
    {input: "get the groceries!",coplete:false},
    {input: "Learn React!",coplete:false},
    {input: "Go to the gym!",coplete:true},
  ]
 

  return (
    <> 
      <Header todos={todos} />
      <Tabs todos={todos} />
      <TodoList todos={todos} />
      <TodoInput />
    </>
    
      
  )
}

export default App
