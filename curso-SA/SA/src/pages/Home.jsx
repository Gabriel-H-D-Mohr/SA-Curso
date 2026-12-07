import './home.css'
import '../App.css'
import Link from '../components/navigatorLink';
import Carros from '../components/carros';
function Home(){
    return(
        <div className="Page">
            <nav className='nav'>
                
                <Link path={'/Carros'} nome={'Ver carrinho'} />
                <Link path={'/Admin'} nome={'Sou Admin'} />
            </nav>
            <section className="center-page">
                
                <Carros />
            </section>
         </div>
    )
}
export default Home;