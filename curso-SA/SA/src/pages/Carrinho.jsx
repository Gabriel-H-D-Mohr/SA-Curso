
import './styles/home.css';
import '../App.css';
import './styles/Carros.css';

import Link from '../components/navigatorLink';

import useRelacionamentoTabelas from '../hooks/useRelacionamentoTabelas';

import {
    excluirCarrinho,
    LimparTabelaCarrinho
} from '../database/db';

function Carrinho() {
    const {
        data: carros,
        loading,
        error
    } = useRelacionamentoTabelas("carrinho", "carros");

    async function removerCarro(id) {
        try {
            await excluirCarrinho(id);
            window.location.reload();
        } catch (erro) {
            console.error("Erro ao remover carro:", erro);
        }
    }

    async function limparCarrinho() {
        try {
            await LimparTabelaCarrinho();
            window.location.reload();
        } catch (erro) {
            console.error("Erro ao limpar carrinho:", erro);
        }
    }

    return (
        <div className='Page'>
            <nav className='nav'>
                <Link path={'/'} nome='Pagina Principal'></Link>
                <Link path={'/Carrinho'} nome={'Ver carrinho'} />
                <Link path={'/Admin'} nome={'Sou Admin'} />
                <Link path={'/Login'} nome={'Fazer login'}/>
                <Link path={'/Cadastro'} nome={'Cadastrar usuário'}/>
            </nav>
            <section className='center-page'>
                
                <h1>Meu Carrinho</h1>

                {loading && <p>Carregando carrinho...</p>}

                {error && <p>Ocorreu um erro ao carregar o carrinho.</p>}

                {!loading && !error && (
                    <>
                        {!carros.length ? (
                            <p>Seu carrinho está vazio.</p>
                        ) : (
                            <>
                                <div id="carro">
                                    {carros.map(carro => (
                                        <div className="carro" key={carro.id}>

                                            <img
                                                src={carro.url}
                                                alt={carro.descricao}
                                            />

                                            <p>
                                                Descrição: {carro.descricao}
                                            </p>

                                            <button
                                                onClick={() => removerCarro(carro.id)}
                                                className="btn btn-danger"
                                            >
                                                Remover do carrinho
                                            </button>

                                        </div>
                                    ))}
                                </div>

                                <button onClick={limparCarrinho}>
                                    Limpar carrinho
                                </button>

                                <button onClick={() => alert("Função de compra ainda não implementada.")}>
                                    Finalizar compra
                                </button>
                            </>
                        )}
                    </>
                )}

            </section>
        </div>
    );
}

export default Carrinho;
