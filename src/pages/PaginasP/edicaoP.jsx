import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';

export default function EditarPresos(){

const [preso, setPreso] = useState({ nome: "", idade: "", crime: "", estado: "", id:''   });
const [carregando, setCarregando] = useState(true);
const [erro, setErro] = useState("");
const navigate = useNavigate();


useEffect(() => {
    const carregarPreso = async () => {
        try {
        const resposta = await fetch("http://localhost:3001/EdicaoPresos");
        const dados = await resposta.json();
        setPreso(dados);
    } catch (err) {
        console.log("Erro ao carregar presos:", err);
        setErro("Erro ao carregar presos do servidor.");
    } finally {
        setCarregando(false);
    }    };
    carregarPreso();
}, []);

const Porra = async (e) => {
    e.preventDefault();

    try {
        const resposta = await fetch("http://localhost:3001/EdicaoPresos", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(preso)
        });
        
        const data = await resposta.json();
        console.log("Resposta:", data);
        
        alert("Preso atualizado com sucesso!");
        navigate('/presos');
        
    } catch(err) {                 
        console.log('Erro ao atualizar preso:', err);
    }
}


return(
    <div>
        <div>
            <h1>Editar Preso</h1>
                <form onSubmit={Porra}>
                    <input 
                    value={preso.nome}
                    onChange={(e) => setPreso({ ...preso, nome: e.target.value })} 
                     />    
                    <input 
                    value={preso.idade}
                    onChange={(e) => setPreso({ ...preso, idade: e.target.value })}
                     />
                    <input 
                    value={preso.crime}
                    onChange={(e) => setPreso({ ...preso, crime: e.target.value })}/>
                    <input 
                    value={preso.estado}
                    onChange={(e) => setPreso({ ...preso, estado: e.target.value })}/>
                  <button type="submit">alterar preso</button>
                </form> 

        </div>
    </div>
    );
}