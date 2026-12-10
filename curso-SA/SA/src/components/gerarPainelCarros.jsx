
import { salvarCarrinho } from "../database/db";
import useDataBase from "../hooks/useDataBase";
import { useState } from "react";
import "../App.css";

function Carros() {
    const { data: carros, loading, error } = useDataBase("carros");
    const [logado] = useState(
        localStorage.getItem("usuarioLogado") !== null
    );

    if (loading) return <div>Carregando...</div>;

    if (error) return <div>Ocorreu um erro ao buscar os carros.</div>;

    if (!carros.length) return <div>Nenhum carro encontrado.</div>;

    return (
        <div id="carro">
            {carros.map((carro) => (
                <div className="carro" key={carro.id}>
                    <img src={carro.url} alt={carro.descricao} />

                    <p>Descrição: {carro.descricao}</p>

                    {logado && <button onClick={() => salvarCarrinho(carro.id)}>
                        Mandar pro carrinho </button>
                    }
                    
                </div>
            ))}
        </div>
    );
}

export default Carros;
