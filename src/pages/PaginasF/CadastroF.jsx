import { Link } from "react-router-dom";
import style from "./CadastroF.module.css";

export default function cadastro() {
  return (
    <div className={style.caixaGot}>
      <header className={style.cabecalho}>
        <Link to="/">⬅️voltar</Link>
      </header>
      <div className={style.containerL}>
        <div className={style.caixaL}>
          <form className={style.form}>
            <h1 className={style.h1}>Cadastro</h1>
            <label>Email</label>
            <input type="email" placeholder="Digite seu email" />
            <label>Senha</label>
            <input type="password" placeholder="Digite sua senha" />
            <label>Confirme a senha</label>
            <input type="password" placeholder="Digite sua senha" />
            <Link  to="/presos">Entrar</Link>
            <p>
              ja tem uma conta? <Link to="/src/pages/Login">entrar</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}