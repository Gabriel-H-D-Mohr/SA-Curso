import { Link } from "react-router-dom";
function navigatorLink({path,nome}){
    return(
        <>
            <Link className="textoDestaque" to={path}>{nome}</Link>
        </>
    )
}export default navigatorLink;