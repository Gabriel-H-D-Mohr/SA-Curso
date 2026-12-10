import "../App.css";
import { useState } from "react";
import Link from "../components/navigatorLink";
import {
    salvarCarro,
    excluirCarro,
    atualizarCarro,
    LimparTabelaVitrine
} from "../database/db";

function Admin() {
    const [url, setUrl] = useState("");
    const [descricao, setDescricao] = useState("");

    const [idExcluir, setIdExcluir] = useState("");
    const [idAtualizar, setIdAtualizar] = useState("");
    const [urlAtualizar, setUrlAtualizar] = useState("");
    const [descricaoAtualizar, setDescricaoAtualizar] = useState("");

    const [mensagem, setMensagem] = useState("");

    // CADASTRAR
    const criarCarro = async (e) => {
        e.preventDefault();
        setMensagem("");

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
            setMensagem("Erro ao salvar.");
        }
    };

    // EXCLUIR
    const handleExcluir = async () => {
    setMensagem("");

    if (!idExcluir) {
        alert("Preencha o ID para excluir.");
        return;
    }

    try {
        await excluirCarro(Number(idExcluir));

        setIdExcluir("");
        setMensagem("Carro excluído com sucesso!");

    } catch (erro) {
        console.error(erro);
        setMensagem("Erro ao excluir. Verifique se o ID existe.");
    }
};

    // ATUALIZAR
    const handleAtualizar = async () => {
    setMensagem("");

    if (!idAtualizar) {
        alert("Informe o ID do carro.");
        return;
    }

    if (!urlAtualizar.trim() && !descricaoAtualizar.trim()) {
        alert("Informe pelo menos um campo para atualizar.");
        return;
    }

    try {
        const alteracoes = {};

        if (urlAtualizar.trim()) {
            alteracoes.url = urlAtualizar;
        }

        if (descricaoAtualizar.trim()) {
            alteracoes.descricao = descricaoAtualizar;
        }

        await atualizarCarro(Number(idAtualizar), alteracoes);

        setIdAtualizar("");
        setUrlAtualizar("");
        setDescricaoAtualizar("");

        setMensagem("Carro atualizado com sucesso!");

    } catch (erro) {
        console.error(erro);
        setMensagem("Erro ao atualizar. Verifique o ID.");
    }
};

    return (
            <div className="Page">
                <nav className='nav'>
                    <Link path={"/"} nome="Pagina Principal" />
                    <Link path={'/Carrinho'} nome={'Ver carrinho'} />
                    <Link path={'/Admin'} nome={'Sou Admin'} />
                    <Link path={'/Login'} nome={'Fazer login'}/>
                    <Link path={'/Cadastro'} nome={'Cadastrar usuário'}/>
                </nav>

                <section className="center-page">
 
                    <form onSubmit={criarCarro}>

                        <h1>Cadastrar carro</h1>

                        <input
                            type="text"
                            placeholder="URL"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            required
                        />

                        <input
                            type="text"
                            placeholder="Descrição"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            required
                        />

                        <button type="submit">
                            Salvar Carro
                        </button>

                        <hr />

                        <h1>Excluir carro</h1>

                        <input
                            type="number"
                            placeholder="ID para excluir"
                            value={idExcluir}
                            onChange={(e) => setIdExcluir(e.target.value)}
                            min="0"
                        />

                        <button type="button" onClick={handleExcluir}>
                            Excluir por ID
                        </button>
                        
                        <button type="button" onClick={LimparTabelaVitrine}>
                            Limpar toda a vitrine
                        </button>

                        <hr />

                        <h1>Atualizar carro</h1>

                        <input
                            type="number"
                            placeholder="ID do carro"
                            value={idAtualizar}
                            onChange={(e) => setIdAtualizar(e.target.value)}
                            min="0"
                        />

                        <input
                            type="text"
                            placeholder="Nova URL (opcional)"
                            value={urlAtualizar}
                            onChange={(e) => setUrlAtualizar(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Nova descrição (opcional)"
                            value={descricaoAtualizar}
                            onChange={(e) => setDescricaoAtualizar(e.target.value)}
                        />

                        <button type="button" onClick={handleAtualizar}>
                            Atualizar carro
                        </button>

                        <p>{mensagem}</p>

                    </form>
                </section>
            </div>
    );
}

export default Admin;
