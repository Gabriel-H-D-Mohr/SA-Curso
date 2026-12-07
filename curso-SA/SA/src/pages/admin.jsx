import "../App.css"
import "../database/db"
import { useState } from "react";
import Link from '../components/navigatorLink';
import { salvarCarro } from "../database/db"; 
import { excluirCarro } from "../database/db";

function Admin(){
    const [url, setUrl] = useState("");
    const [descricao, setDescricao] = useState("");
    const [id, setId] = useState("");
    const [mensagem, setMensagem] = useState("");

  const criarCarro = async (e) => {
    e.preventDefault()
    setMensagem("")

    if (!url.trim() || !descricao.trim()) {
      alert("Preencha todos os campos.");
      return;
    }

    try {
      await salvarCarro(url, descricao);
      setUrl("");
      setDescricao("");
      setMensagem("Carro salvo com sucesso!");
      
    } catch (erro) {
      console.error(erro);
      alert("Não foi possível salvar o carro.");
      setMensagem("Erro ao salvar.");
    }
  };

  
  const handleExcluir = async () => {
    setMensagem("");
    if (!id) {
      alert("Preencha o ID para excluir.")
      return
    }

    try {
      await excluirCarro(Number(id))
      setId("")
      alert("Carro excluído com sucesso!")
    } catch (erro) {
      console.error(erro)
      alert("Erro ao excluir. Verifique se o ID existe.")
     
    }
  }

    return(
        <div className="Page">
            <section className="center-page">
                 <Link path={'/'} nome='Pagina Principal'></Link>
                    <form onSubmit={criarCarro}>
                        
                             <input
                type="text"
                placeholder="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
              
              <input
                type="text"
                placeholder="descrição"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                required
              />

              <button type="submit">Salvar Carro</button>
              
             

              <hr /> 

              <input
                type="text"
                placeholder="ID para Excluir"
                value={id}
                onChange={(e) => setId(e.target.value)}
              />

              
              <button type="button" onClick={handleExcluir}>
                Excluir por ID
              </button>

                    </form>
            </section>

        </div>
    )
}
export default Admin;