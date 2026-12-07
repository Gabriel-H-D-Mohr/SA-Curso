import './home.css'
import '../App.css'
import Link from '../components/navigatorLink';
function Home(){
    return(
        <div id="Home">
            <section id="center">
                <Link path={'/Carros'} nome={'Carros'} />
            </section>
         </div>
    )
}
export default Home;