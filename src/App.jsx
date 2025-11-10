import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

import Home from './pages/PaginasF/Home'
import Login from './pages/PaginasF/LoginF'
import Cadastro from '/src/pages/PaginasF/CadastroF'

import PaginaP from './pages/PaginasP/PaginaP'


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/src/pages/Login" element={<Login/>}/>
        <Route path="/src/pages/cadastro" element={<Cadastro />}/>
        <Route path="/presos" element={<PaginaP />}/>
      </Routes>
    </BrowserRouter>
  )
}