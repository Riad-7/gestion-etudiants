import Students from './pages/Students'
import Navbar from './layout/Navbar'
import AddStudent from './students/AddStudent'
import { Route, Routes } from 'react-router-dom'
import EditStudent from './students/EditStudent'
import DetailStudent from './students/DetailStudent'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
          <Route path="/students" element={<Students />}/>
          <Route path="/add" element={<AddStudent />}/>
          <Route path="/student/:id/edit" element={<EditStudent />}/>
          <Route path="/student/:id" element={<DetailStudent />}/>
      </Routes>
    </>
  )
}

export default App
