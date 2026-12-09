import "./styles/Login.css"
import { useState } from "react";
import {
  validarLogin,
} from "../database/db.js";
import BotaoNavegacao from "../components/navigatorButton.jsx";

function Login() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [logado, setLogado] = useState(false);

  // Função para fazer login
  const entrar = async () => {
    try {
      if (!usuario || !senha) {
        setMensagem("Preencha todos os campos.");
        return;
      }

      const resultado = await validarLogin(usuario, senha);

      if (resultado) {
        setLogado(true);
        setMensagem("");
      } else {
        setMensagem("Usuário ou senha incorretos.");
      }

    } catch (erro) {
      setMensagem("Erro ao acessar o banco de dados.");
    }
  };

  // Tela após o login
  if (logado) {
    return (
      <div>
        <h1>Bem-vindo, {usuario}!</h1>
        <button onClick={() => {
          setLogado(false);
          setUsuario("");
          setSenha("");
        }}>
          Sair
        </button>
      </div>
    );
  }

  // Tela de login
  return (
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

      <button onClick={() => {
          setLogado(false);
          setUsuario("");
          setSenha("");
        }}>
          Sair da conta
        </button>
      <p>{mensagem}</p>
    </div>
  );
}

export default Login;