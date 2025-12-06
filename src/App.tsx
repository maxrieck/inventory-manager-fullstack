import './App.css'
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import Homepage from './pages/Homepage'
import Inventory from './pages/Inventory'
import Settings from './pages/Settings'
import Contact from './pages/Contact'

const App:React.FC = () => {


  return (
    <BrowserRouter>
      
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/inventory' element={<Inventory />} />
        <Route path='/settings' element={<Settings />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      
    </BrowserRouter>
  )
}

export default App
