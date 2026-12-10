import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Carrinho from "./pages/Carrinho";
import Admin from "./pages/admin";
import Cadastro from "./pages/Cadastro";

function App() {

    // Verifica se já existe um usuário logado
    const [logado, setLogado] = useState(false);
    return (
      <div className="App">
        <BrowserRouter>
          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/login"
              element={<Login setLogado={setLogado}/> }
            />

            <Route
              path="/Cadastro"
              element={<Cadastro />}
            />

            <Route
              path="/Cadastro"
              element={<Cadastro />}
            />
            
            <Route
              path="/Carrinho"
              element={<Carrinho />}
            />

              <Route
                path="/Admin"
                element={<Admin />}
              />
          </Routes>
        </BrowserRouter>
      </div>
    );
}

export default App;