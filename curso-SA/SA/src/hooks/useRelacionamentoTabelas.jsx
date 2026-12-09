
import { useEffect, useState } from "react";
import { db } from "../database/db";

function useRelacionamentoTabelas(
    tabelaOrigem,
    tabelaDestino,
    campoRelacionamento = "id"
) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ativo = true;

        async function buscarRelacionamento() {
            setLoading(true);
            setError(null);

            try {
                const database = await db;

                const registrosOrigem = await database.getAll(tabelaOrigem);

                const registrosRelacionados = await Promise.all(
                    registrosOrigem.map(registro =>
                        database.get(
                            tabelaDestino,
                            Number(registro[campoRelacionamento])
                        )
                    )
                );

                if (ativo) {
                    setData(registrosRelacionados.filter(Boolean));
                }

            } catch (erro) {
                if (ativo) {
                    setError(erro);
                }

            } finally {
                if (ativo) {
                    setLoading(false);
                }
            }
        }

        buscarRelacionamento();

        return () => {
            ativo = false;
        };

    }, [tabelaOrigem, tabelaDestino, campoRelacionamento]);

    return {
        data,
        loading,
        error
    };
}

export default useRelacionamentoTabelas;
