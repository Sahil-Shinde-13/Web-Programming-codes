import axios from "axios";
import { useEffect, useState } from "react"



function Dashboard() {

    const[emps,setEmps] = useState([]);

    const fetchApi = () =>{
        axios.get("http://localhost:8080/emps")
        .then((result) => setEmps(result.data))
        .catch((err) => console.log(err)
        )
    }

    useEffect(()=>{
        fetchApi();
    })

  return (
    <div>
        <h1>Hello</h1>
        <table>
            <tbody>
                <tr>
                    <td>Name:</td>
                    <td><input type="text" /></td>
                </tr>
                <tr>
                    <td>Address:</td>
                    <td><input type="text"/></td>
                </tr>
            </tbody>
        </table>

    </div>
  )
}

export default Dashboard