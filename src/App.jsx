import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Login from '/src/pages/LoginF'
import Cadastro from '/src/pages/CadastroF'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/src/pages/Login" element={<Login/>}/>
        <Route path="/src/pages/cadastro" element={<Cadastro />}/>
        
      </Routes>
    </BrowserRouter>
  )
}