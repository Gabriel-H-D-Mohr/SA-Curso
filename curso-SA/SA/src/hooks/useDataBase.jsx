import { useEffect, useState } from "react";
import { db } from "../database/db";
import { salvarCarro } from "../database/db";

function useDataBase(tabela) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function buscarDados() {
            setLoading(true);
            setError(null);

            try {
                const database = await db;

                const resultado = await database.getAll(tabela);

                setData(resultado);
            } catch (erro) {
                setError(erro);
            } finally {
                setLoading(false);
            }
        }

        buscarDados();
    }, [tabela]);

    return {
        data,
        loading,
        error
    };
}

export default useDataBase;
