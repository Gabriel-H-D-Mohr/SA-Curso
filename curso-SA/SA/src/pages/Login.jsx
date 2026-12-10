
import "./styles/Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { validarLogin } from "../database/db.js";
import BotaoNavegacao from "../components/navigatorButton.jsx";
import Link from "../components/navigatorLink";

function Login({ setLogado }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");

  const navigate = useNavigate();

  //Função para sair da conta
  const sairDaConta = () => {
    localStorage.removeItem("usuarioLogado");

    setLogado(false);

    setUsuario("");
    setSenha("");
    setMensagem("Você saiu da sua conta!");
  };

  // Função para fazer login
  const entrar = async () => {
    try {
      if (!usuario || !senha) {
        setMensagem("Preencha todos os campos.");
        return;
      }

      const resultado = await validarLogin(usuario, senha);

      if (resultado) {
        // Salva o usuário que está logado
        localStorage.setItem("usuarioLogado", usuario);
        setLogado(true);
        setMensagem("");
        navigate("/");

      } else {
        setMensagem("Usuário ou senha incorretos.");
      }

    } catch (erro) {
  console.error("Erro ao fazer login:", erro);
  setMensagem("Erro ao acessar o banco de dados: " + erro.message);
}
  };

  return (
    <div className="Page">
      <nav className='nav'>
        <Link path={"/"} nome="Pagina Principal" />
        <Link path={'/Carrinho'} nome={'Ver carrinho'} />
        <Link path={'/Admin'} nome={'Sou Admin'} />
        <Link path={'/Cadastro'} nome={'Cadastrar usuário'}/>
      </nav>

      <div className="login">
      <h1>Login</h1>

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

      <button onClick={entrar}>
        Entrar
      </button>

      <BotaoNavegacao path="/Cadastro" className="botaoCadastro">
        Não tenho cadastro
      </BotaoNavegacao>

      <button onClick={sairDaConta}>
        Sair da conta
      </button>

      <p>{mensagem}</p>
      </div>
    </div>
  );
}

export default Login;