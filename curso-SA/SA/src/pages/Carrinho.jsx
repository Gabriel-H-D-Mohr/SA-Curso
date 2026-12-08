import './styles/home.css'
import '../app.css'
import './styles/Carros.css'
import Link from '../components/navigatorLink'
function Carrinho(){
    return(
        <div className='Page'> 
            <section className='center-page'>
                <Link path={'/'} nome='Pagina Principal'></Link>
                {/* aqui pode ser o carrinho */}
            </section>
        </div>
    )
}
export default Carrinho;
