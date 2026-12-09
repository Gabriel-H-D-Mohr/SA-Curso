
import {
    excluirCarrinho
} from "../database/db";

import useRelacionamentoTabelas from "../hooks/useRelacionamentoTabelas";
import "../App.css";

function Carrinho() {
    const {
        data: carros,
        loading,
        error
    } = useRelacionamentoTabelas("carrinho", "carros");

    if (loading) return <div>Carregando carrinho...</div>;

    if (error) return <div>Ocorreu um erro ao carregar o carrinho.</div>;

    if (!carros.length) return <div>Seu carrinho está vazio.</div>;

    return (
        <div id="carro">
            {carros.map(carro => (
                <div className="carro" key={carro.id}>
                    <img src={carro.url} alt={carro.descricao} />

                    <p>Descrição: {carro.descricao}</p>

                    <button onClick={() => excluirCarrinho(carro.id)}>
                        Remover do carrinho
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Carrinho;
