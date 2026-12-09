import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Carrinho from "./pages/Carrinho";
import Admin from "./pages/admin";
import Cadastro from "./pages/Cadastro";

function App() {

    // Verifica se já existe um usuário logado
    const [logado, setLogado] = useState(
        localStorage.getItem("usuarioLogado") !== null
    );

    return (
      <div className="App">
        <BrowserRouter>
          <Routes>

              {/* Página inicial protegida */}
            <Route
              path="/"
              element={logado ? <Home /> : <Navigate to="/login" />}
            />

              {/* Login */}
            <Route
              path="/login"
              element={<Login setLogado={setLogado} />}
            />

              {/* Cadastro */}
            <Route
              path="/Cadastro"
              element={<Cadastro />}
            />
            
              {/* Outras páginas protegidas */}
            <Route
              path="/Carrinho"
              element={logado ? <Carrinho /> : <Navigate to="/login" />}
            />

              <Route
                path="/Admin"
                element={logado ? <Admin /> : <Navigate to="/login" />}
              />
          </Routes>
        </BrowserRouter>
      </div>
    );
}

export default App;