import { listarCarros } from "../database/db";
import { useState, useEffect } from "react";
import '../App.css';

function Carros() {
    const [carros, setCarros] = useState([]);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        async function buscarCarros() {
            const resultado = await listarCarros();
            setCarros(resultado);
            setCarregando(false);
        }
        buscarCarros();
    }, []);

    if (carregando) return <div>Carregando...</div>;
    if (!carros.length) return <div>Nenhum carro encontrado.</div>;

    return (
        <div id="carro">
            {carros.map((carro) => (
                <div  className="carro" key={carro.id}>
                     <img src={carro.url} alt={carro.descricao} />
                    <p>Descrição: {carro.descricao}</p>
                    
                   
                </div>
            ))}
        </div>
    );
}

export default Carros;