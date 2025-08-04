import './App.css'
import TodoHeading from './components/TodoHeading'
import TodoForm from './components/TodoForm'
import ListCard from './components/ListCard'

function App() {

  return (
    <>
      <div class= "container">
        <TodoHeading/>
        <TodoForm/>
        <ListCard
        List= "Learn HTML & CSS"
        />
        <ListCard
        List= "Build a To-Do App"
        />
        <ListCard
        List= "Practice Everyday"
        />

      </div>
     
    </>
  )
}

export default App
