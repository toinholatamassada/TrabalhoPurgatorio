import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import style from "./PaginaP.module.css";

export default function PaginaP (){
  
const [presos, setPresos] = useState([]);
const [novoPreso, setNovoPreso] = useState({ 
    nome: "",
    idade: "", 
    crime: "", 
    estado: "" },);

  useEffect(() =>{
    const carregarPresos = async() => {
      try{
        const resposta = await fetch('http://localhost:3001/presos');
        const dados = await resposta.json();
        setPresos(dados)
      }catch (err){
        console.log("erro ao carregar presos:", err);
      }
    };
    
    carregarPresos();
  }, []);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!novoPreso.nome.trim() || 
        !novoPreso.idade.trim() || 
        !novoPreso.crime.trim() || 
        !novoPreso.estado.trim()) 
    {
      alert("Preencha todos os campos!");
      return;
    }
  try{ 
    const res = await fetch('http://localhost:3001/presos',{
    method: "POST",
    headers: {"Content-type": "application/json"},
    body: JSON.stringify(novoPreso),
    });  
  

    if (res.ok){
      setPresos([...presos, novoPreso]);
      setNovoPreso({nome: "", idade: "", crime: "", estado: ""})
      alert("preso adicionado com sucesso")
    }else {
      alert('erro ao adiconar preso')
    }
  }catch (err){
    console.error("Erro ao enviar preso:", err);
    alert("Erro de conexão com o servidor!");
  }
};
  
  return(
    <div>
      <header>
        <form onSubmit={handleSubmit}>
        <input
          value={novoPreso.nome}
          onChange={(e) => 
            setNovoPreso({...novoPreso, nome: e.target.value})
        }
          placeholder="nome"
        />

        <input
          value={novoPreso.idade}
          onChange={(e) => 
            setNovoPreso({...novoPreso, idade: e.target.value})
          }
          placeholder="idade"
        />

        <input
          value={novoPreso.crime}
          onChange={(e) => 
            setNovoPreso({...novoPreso, crime: e.target.value})
          }
          placeholder="crime"
        />

        <input
          value={novoPreso.estado}
          onChange={(e) =>
            setNovoPreso({...novoPreso,estado: e.target.value})
          }
          placeholder="estado"
        />

        <button type="submit">adicionar</button>
        </form>
      </header>
      <div>
        {presos.map((presos, i) => (
          <div key={i} className={style.bordaP}>
            <div>
              <strong>nome: </strong>
              {presos.nome}
            </div>
            <div>
              <strong>idade: </strong>
              {presos.idade}
            </div>
            <div>
              <strong>crime: </strong>
              {presos.crime}
            </div>
            <div>
              <strong>estado: </strong>
              {presos.estado}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  }