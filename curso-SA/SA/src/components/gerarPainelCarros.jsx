// import { salvarCarrinho } from "../database/db";
// import useDataBase from "../hooks/useDataBase";
// import { useState } from "react";
// import "../App.css";

// function Carros() {
//     const { data: carros, loading, error } = useDataBase("carros");
//     const [logado] = useState(
//         localStorage.getItem("usuarioLogado") !== null
//     );

//     if (loading) return <div>Carregando...</div>;

//     if (error) return <div>Ocorreu um erro ao buscar os carros.</div>;

//     if (!carros.length) return <div>Nenhum carro encontrado.</div>;

//     return (
//         <div id="carro">
//             {carros.map((carro) => (
//                 <div className="carro" key={carro.id}>
//                     <img src={carro.url} alt={carro.descricao} />

//                     <p>Descrição: {carro.descricao}</p>

//                     {logado && <button onClick={() => salvarCarrinho(carro.id)}>
//                         Mandar pro carrinho </button>
//                     }
                    
//                 </div>
//             ))}
//         </div>
//     );
// }

// export default Carros;


import { salvarCarrinho } from "../database/db";
import useDataBase from "../hooks/useDataBase";
import { useState } from "react";
import "../App.css";

const CARROS_PADRAO = [
    {
        id: "padrao-1",
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTED2szINWNChABYAH7j6QFIIl6m5rY4cFS-KqAYlL3JA&s=10",
        descricao: "Koenigsegg Jesko - Exemplo",
        isPadrao: true
    },
    {
        id: "padrao-2",
        url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC2fDYbBqbp9XgKZP8n2ZbUdWiHUiv8Dh-dCOfiMZb0A&s=10",
        descricao: "Aston Martin Valhalla - Exemplo",
        isPadrao: true
    },
    {
        id: "padrao-3",
        url: "https://a.storyblok.com/f/322327/7680x3296/b401f0972d/mission-s-exterior.jpg/m/2560x1097/smart/filters:format(webp)",
        descricao: "Porsche Mission - Exemplo",
        isPadrao: true
    }
];

function Carros() {
    const { data: carros, loading, error } = useDataBase("carros");

    const [logado] = useState(
        localStorage.getItem("usuarioLogado") !== null
    );

    if (loading) return <div>Carregando...</div>;

    if (error) return <div>Ocorreu um erro ao buscar os carros.</div>;

    const carrosExibidos =
        Array.isArray(carros) && carros.length > 0
            ? carros
            : CARROS_PADRAO;

    return (
        <div id="carro">
            {carrosExibidos.map((carro) => (
                <div className="carro" key={carro.id}>
                    <img
                        src={carro.url}
                        alt={carro.descricao}
                    />

                    <p>Descrição: {carro.descricao}</p>

                    {logado && !carro.isPadrao && (
                        <button onClick={() => {
                            salvarCarrinho(carro.id);
                            alert("Carro enviado para o carrinho.");
                        }}>
                            Mandar pro carrinho
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}

export default Carros;