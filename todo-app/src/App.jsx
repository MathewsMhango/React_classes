import { Header } from "./componets/Header"
import { Tabs } from "./componets/Tabs"
import { TodoCard } from "./componets/TodoCard"
import { TodoInput } from "./componets/TodoInput"
import { TodoList } from "./componets/TodoList"

function App() {
  let x= 3
 

  return (
    <div> 
      <Header />
      <Tabs />
      <TodoList />
      <TodoInput />
    </div>
    
      
  )
}

export default App
