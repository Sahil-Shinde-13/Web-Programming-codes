
import { Navigate} from "react-router-dom";

function ProtectedRoute(props) {

    var isLoggedIn = sessionStorage.getItem("IsLoggedIn");
    if(isLoggedIn == "true"){
        return props.children;
    }
    else{
        return <Navigate to={"/login"}/>
    }
    
}

export default ProtectedRoute