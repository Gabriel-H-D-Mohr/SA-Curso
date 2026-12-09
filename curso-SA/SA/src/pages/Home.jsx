import './styles/Home.css'
import '../App.css'
import Link from '../components/navigatorLink';
import Carros from '../components/gerarPainelCarros';
function Home(){
    return(
        <div className="Page">
            <nav className='nav'>
                
                <Link path={'/Carrinho'} nome={'Ver carrinho'} />
                <Link path={'/Admin'} nome={'Sou Admin'} />
                <Link path={'/Login'} nome={'Fazer login'}/>
                <Link path={'/Cadastro'} nome={'Cadastrar usuário'}/>
            </nav>
            <section className="center-page">
                
                <Carros />
            </section>
         </div>
    )
}
export default Home;