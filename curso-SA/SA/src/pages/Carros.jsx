import './home.css'
import '../app.css'
import './Carros.css'
import Link from '../components/navigatorLink'
function Carros(){
    return(
        <div id='Carros'> 
            <section id='CarrosShowcase'>
                <Link path={'/'} nome='Pagina Principal'></Link>
            </section>
        </div>
    )
}
export default Carros;
