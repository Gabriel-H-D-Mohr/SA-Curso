import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Carros from "./pages/Carros";
import Admin  from "./pages/admin";
function App(){
      return(
        <div className="App">
          <BrowserRouter>
              <Routes>
                  <Route path='/' exact element={<Home />}></Route>
                  <Route path='/login' exact element={<Login />}></Route>
                  <Route path='/Carros' exact element={<Carros />}></Route>
                  <Route path="/Admin" exact element={<Admin />}></Route>
              </Routes>

          </BrowserRouter>
        </div>
      )
} export default App;