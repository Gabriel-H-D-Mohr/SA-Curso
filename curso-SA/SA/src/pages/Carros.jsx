import './home.css'
import '../app.css'
import './Carros.css'
import Link from '../components/navigatorLink'
function Carros(){
    return(
        <div className='Page'> 
            <section className='center-page'>
                <Link path={'/'} nome='Pagina Principal'></Link>
            </section>
        </div>
    )
}
export default Carros;
