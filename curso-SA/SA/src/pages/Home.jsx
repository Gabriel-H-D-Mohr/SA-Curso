import './home.css'
import '../App.css'
import Link from '../components/navigatorLink';
import Carros from '../components/carros';
function Home(){
    return(
        <div className="Page">
            <section className="center-page">
                <Link path={'/Carros'} nome={'Carros'} />
                <Link path={'/Admin'} nome={'Admin'} />
                <Carros />
            </section>
         </div>
    )
}
export default Home;