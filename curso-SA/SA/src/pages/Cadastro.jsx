import "./styles/Cadastro.css"
import { useState } from "react";
import {
  cadastrarUsuario
} from "../database/db.js";
import BotaoNavegacao from "../components/navigatorButton.jsx";
import Link from "../components/navigatorLink.jsx"
function Cadastro() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  // Função para cadastrar
  const cadastrar = async () => {
    try {
      if (!usuario || !senha) {
        setMensagem("Preencha todos os campos.");
        return;
      }

      await cadastrarUsuario(usuario, senha);

      setMensagem("Usuário cadastrado com sucesso!");
      setUsuario("");
      setSenha("");

    } catch (erro) {
      setMensagem("Não foi possível cadastrar. Esse usuário pode já existir.");
    }
  };

  // Tela de cadastro
  return (
    <div className="Page">
      <nav className='nav'>
        <Link path={"/"} nome="Pagina Principal" />
        <Link path={'/Carrinho'} nome={'Ver carrinho'} />
        <Link path={'/Admin'} nome={'Sou Admin'} />
        <Link path={'/Login'} nome={'Fazer login'}/>
      </nav>
      <section className="cadastro">
        <h1>Cadastro</h1>

        <input
          type="text"
          placeholder="Digite seu usuário"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />

        <input
          type="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <button onClick={cadastrar}>
          Cadastrar usuário
        </button>

        <BotaoNavegacao path={"/Login"} nome={"irLogin"}>
        Fazer login
        </BotaoNavegacao>
       <p>{mensagem}</p>
      </section>
    </div>
  );
}

export default Cadastro;