//Video 067
import StudentCard2 from "./components/StudentCard2"
import ExamCard from "./components/ExamCard"

function App() {
  const student = {
    id: 1,
    name: 'Jane Doe',
    course: "Software Engineering"
  }

 
  return (
    <>
    <StudentCard2 student={student} />
    <ExamCard student={student}/>
    
    
    </>
  )
}

export default App
