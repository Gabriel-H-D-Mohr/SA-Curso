import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Carrinho from "./pages/Carrinho";
import Admin  from "./pages/admin";
import Cadastro from "./pages/Cadastro";
function App(){
      return(
        <div className="App">
          <BrowserRouter>
              <Routes>
                  <Route path='/' exact element={<Home />}></Route>
                  <Route path='/login' exact element={<Login />}></Route>
                  <Route path='/Carrinho' exact element={<Carrinho />}></Route>
                  <Route path="/Admin" exact element={<Admin />}></Route>
                  <Route path="/Cadastro" exact element={<Cadastro />}></Route>
              </Routes>

          </BrowserRouter>
        </div>
      )
} export default App;