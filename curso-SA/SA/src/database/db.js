import { openDB } from "idb";

const conectarDB = async () => {
  return await openDB("meu-app-db", 3, {
    upgrade(db) {

      // Tabela de carros
      if (!db.objectStoreNames.contains("carros")) {
        db.createObjectStore("carros", {
          keyPath: "id",
          autoIncrement: true,
        });
      }

      // Tabela de usuários
      if (!db.objectStoreNames.contains("usuarios")) {
        db.createObjectStore("usuarios", {
          keyPath: "usuario",
        });


       } 
       // Tabela Do Carrinho
      
      
      if (!db.objectStoreNames.contains("carrinho")) {
          db.createObjectStore("carrinho", {
          keyPath: "id",
          autoIncrement:true,
        });
      }

    },
  });
};

export const db = conectarDB();

//
const gerarHash = async (senha, salt) => {
  const encoder = new TextEncoder();

  const chave = await crypto.subtle.importKey(
    "raw",
    encoder.encode(senha),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const resultado = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: 100000,
      hash: "SHA-256",
    },
    chave,
    256
  );

  return Array.from(new Uint8Array(resultado))
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
};

export const cadastrarUsuario = async (usuario, senha) => {
  const database = await db;

  const salt = crypto.getRandomValues(new Uint8Array(16));

  const hash = await gerarHash(senha, salt);

  return await database.add("usuarios", {
    usuario,
    hash,
    salt: Array.from(salt),
  });
};

export const validarLogin = async (usuario, senha) => {
  const database = await db;

  const usuarioEncontrado = await database.get(
    "usuarios",
    usuario
  );

  if (!usuarioEncontrado) {
    return false;
  }

  const salt = new Uint8Array(usuarioEncontrado.salt);

  const hashDigitado = await gerarHash(senha, salt);

  return hashDigitado === usuarioEncontrado.hash;
};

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

export const atualizarCarro = async (id, alteracoes) => {
  const database = await db;

  const carroAtual = await database.get("carros", Number(id));

  if (!carroAtual) {
    throw new Error("Carro não encontrado.");
  }

  const carroAtualizado = {
    ...carroAtual,
    ...alteracoes,
    data: new Date().toISOString()
  };

  return await database.put("carros", carroAtualizado);
};

export const excluirCarro = async (id) => {
  const database = await db;
  return await database.delete("carros", Number(id));
};

// Funções Referentes ao carrinho
export const salvarCarrinho = async (id) => {
  const database = await db;
  return await database.add("carrinho", 
  { id}
  );
};

export const excluirCarrinho = async (id) => {
  const database = await db;
  return await database.delete("carrinho", {id});
};