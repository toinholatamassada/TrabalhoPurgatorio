import { Link } from 'react-router-dom'
import style from "./LoginF.module.css" 

  
export default function Login(){
  return(
        <div className={style.caixaGot}>
          <header className={style.cabecalho}>
            <Link to="/">⬅️voltar</Link>
          </header>
          <div className={style.containerL}>
            <div className={style.caixaL}>
                <form>
                  <h1>Login</h1>
                  <label>Email</label>
                  <input type="email" placeholder='Digite seu email'/>
                  <label>Senha</label>
                  <input type="password" placeholder='Digite sua senha'/>
                  <Link to="/presos">Entrar</Link>
                  <p>Não tem uma conta?<Link to="/src/pages/cadastro">Cadastre-se</Link></p>
                </form>
            </div>
          </div>
        </div>
  );
}