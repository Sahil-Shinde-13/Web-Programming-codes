import axios from "axios";
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";


function Login() {

    const [inp, setInput] = useState({userName: "", password: ""});
    const [error,setError] = useState("");

    let navigate = useNavigate();

    useEffect(()=>{
        if(error != ""){
            setTimeout(()=>{
                setError("");
            }, 3000);
        }
    }, [error]);

    const handleLogin = () =>{
        // if(inp.userName == "" || inp.password == ""){
        //     setError("All fields are required");
        //     return;
        // }

        axios.post("http://localhost:9999/login", {username: inp.userName, password: inp.password}).then((result) =>{
            if(result.data.token != undefined){
                debugger;
                sessionStorage.setItem("UserName", inp.userName);
                sessionStorage.setItem("IsLoggedIn", true);
                sessionStorage.setItem("Token", result.data.token);
                navigate("/dashboard", {replace: true});
            }
            else{
                setError("UserName or password is incorrect");
            }
            

        })

    }
  return (
    <>
      <table>
        <tbody>
          <tr>
            <td>User-Name: </td>
            <td>
              <input type="text" placeholder="Enter your Name" value={inp.userName} onChange={(e) => setInput({ ...inp, userName: e.target.value })}/>
            </td>
          </tr>
          <tr>
            <td>Password: </td>
            <td>
              <input type="password" placeholder="Enter your Password" value={inp.password} onChange={(e) => setInput({ ...inp, password: e.target.value })}/>
            </td>
          </tr>
        </tbody>
      </table>
      <div>{error}</div>
      <button onClick={handleLogin}>Login</button>
    </>
  );
}

export default Login