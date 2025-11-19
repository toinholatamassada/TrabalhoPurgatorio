import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import style from "./PaginaP.module.css";

export default function PaginaP() {
  const [presos, setPresos] = useState([]);
  const [novoPreso, setNovoPreso] = useState({ nome: "", idade: "", crime: "", estado: "" });
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const carregarPresos = async () => {
      try {
        const resposta = await fetch("http://localhost:3001/presos");
        const dados = await resposta.json();
        setPresos(dados);
      } catch (err) {
        console.log("Erro ao carregar presos:", err);
        setErro("Erro ao carregar presos do servidor.");
      } finally {
        setCarregando(false);
      }    };
    carregarPresos();
  }, []);

  const deletarPreso = async (id) => {
  const confirmar = window.confirm("Tem certeza que deseja excluir este preso?");
  if (!confirmar) return;

  console.log("Rota chamada:", "http://localhost:3001/presos/porra");
  try {
    const res = await fetch(`http://localhost:3001/presos/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setPresos(presos.filter(presos => presos.id !== id));
      alert("Preso deletado com sucesso!");
    } else {
      alert("Erro ao deletar preso.");
    }
  } catch (err) {
    console.error("Erro ao deletar preso:", err);
    alert("Erro de conexão com o servidor!");
  }
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!novoPreso.nome.trim() || !novoPreso.idade.trim() || !novoPreso.crime.trim() || !novoPreso.estado.trim()) {
      alert("Preencha todos os campos!");
      return;
    }

    if (isNaN(novoPreso.idade) || novoPreso.idade <= 0) {
      alert("A idade deve ser um número válido!");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/presos/novo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(novoPreso),

      });
      console.log(presos, "asas");

      if (res.ok) {
  const novo = await res.json();
  setPresos([...presos, novo]);
  setNovoPreso({ nome: "", idade: "", crime: "", estado: "" });
  alert("Preso adicionado com sucesso!");
} else {
        alert("Erro ao adicionar preso.");
      }
    } catch (err) {
      console.log(presos);
      console.error("Erro ao enviar preso:", err);
      alert("Erro de conexão com o servidor!");
    }
  };

  const editarPreso = async(id) => {
      const presoEditado = presos.find(p => p.id === id);
      console.log(presoEditado);
      try{
        await fetch(`http://localhost:3001/presos/edicao`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(presoEditado),
        });
        navigate('/EdicaoPresos');
        console
      }catch(err){
        console.log("Erro ao enviar preso para edição", err);
      }
    }

  return (
    <div>
      <header>
        <form onSubmit={handleSubmit}>
          <input
            value={novoPreso.nome}
            onChange={(e) => setNovoPreso({ ...novoPreso, nome: e.target.value })}
            placeholder="nome"
          />
          <input
            value={novoPreso.idade}
            onChange={(e) => setNovoPreso({ ...novoPreso, idade: e.target.value })}
            placeholder="idade"
          />
          <input
            value={novoPreso.crime}
            onChange={(e) => setNovoPreso({ ...novoPreso, crime: e.target.value })}
            placeholder="crime"
          />
          <input
            value={novoPreso.estado}
            onChange={(e) => setNovoPreso({ ...novoPreso, estado: e.target.value })}
            placeholder="estado"
          />
        <button type="submit">adicionar</button>          
        </form>

      </header>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {carregando ? (
        <p>Carregando presos...</p>
      ) : (
        presos.length > 0 ? (
          presos.map((preso, i) => (
            <div key={i} className={style.bordaP}>
              <div><strong>Nome: </strong>{preso.nome}</div>
              <div><strong>Idade: </strong>{preso.idade}</div>
              <div><strong>Crime: </strong>{preso.crime}</div>
              <div><strong>Estado: </strong>{preso.estado}</div>
              <button onClick={() => editarPreso(preso.id)}>editar</button>
              <button onClick={(e) =>{
                deletarPreso(preso.id)}}> Excluir</button>
            </div>
          ))
        ) : ( 
          <p>Nenhum preso encontrado.</p>
        )
      )}
    </div>
  );
}