import { listarCarros } from "../database/db";
import { useNavigate } from "react-router-dom";
import navigatorLink from "./navigatorLink";
import { useState, useEffect } from "react";
import { salvarCarrinho } from "../database/db"
import '../App.css';

function Carros() {
    const navigate = useNavigate()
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
                    <button onClick={()=>{ salvarCarrinho(carro.id)}}>Mandar pro carrinho</button>
                   
                </div>
                
            ))}
        </div>
    );
}

export default Carros;