import { openDB } from "idb";


const conectarDB = async () => {
  return await openDB("meu-app-db", 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("carros")) {
        db.createObjectStore("carros", {
          keyPath: "id",
          autoIncrement: true,
        });
      }
    },
  });
};


export const db = conectarDB();

export const salvarCarro = async (url, descricao) => {
  const database = await db;
  return await database.add("carros", {
    url,
    descricao,
    data: new Date().toISOString(),
  });
};

export const buscarCarro = async (id) => {
  const database = await db;
  return await database.get("carros", Number(id));
};

export const listarCarros = async () => {
  const database = await db;
  return await database.getAll("carros");
};

export const atualizarCarro = async (id, url, descricao) => {
  const database = await db;
  const carroAtual = await database.get("carros", Number(id));

  if (!carroAtual) {
    throw new Error("Carro não encontrado.");
  }

 
  return await database.put("carros", {
    id: Number(id), 
    url,
    descricao,
    data: new Date().toISOString(),
  });
};

export const excluirCarro = async (id) => {
  const database = await db;
  return await database.delete("carros", Number(id));
};