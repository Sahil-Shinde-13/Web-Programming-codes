import axios from "axios";
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";


function Dashboard() {

    const[emps,setEmps] = useState([]);
    const[emp,setEmp] = useState({ No: "", Name: "", Address: "" });

    const navigate = useNavigate();

    var name = sessionStorage.getItem("UserName");
    useEffect(()=>{
        debugger;
        var token = sessionStorage.getItem("Token");
        axios.get("http://localhost:9999/emps", {headers: {Authorization: "bearer " + token}})
        .then((result) => {
            debugger;
            return setEmps(result.data);
        });
    },[]);

    console.log(emps);
        const logout = () => {
        sessionStorage.clear();
        navigate("/login", { replace: true });
    };

    const add = () =>{
        setEmps([...emps,emp]);
        setEmp({ No: "", Name: "", Address: "" });
    }

  return (
    <div>
        <div>
            <h1>Welcome {name}</h1>
            <button onClick={logout}>Sign Out</button>
        </div>

        <table>
            <tbody>
                <tr>
                    <td>No</td>
                    <td><input type="text" name="No" value={emp.No} onChange={(e)=> setEmp({...emp, No: e.target.value})}/></td>
                </tr>

               <tr>
                   <td>Name</td>
                    <td><input type="text" name="Name" value={emp.Name} onChange={(e)=> setEmp({...emp, Name: e.target.value})}/></td>
                </tr>
                <tr>
                    <td>Address</td>
                    <td><input type="text" name="Address" value={emp.Address} onChange={(e)=> setEmp({...emp, Address: e.target.value})}/></td>
                </tr>
                <tr>
                    <td colSpan={2}>
                    <button onClick={add}>Add Record</button>
                    </td>
                </tr>
            </tbody>
        </table>

        <br /><br /><br />
        <table>
            <thead>
                <tr>
                    <th>No</th>
                    <th>Name</th>
                    <th>Address</th>
                </tr>
            </thead>
            <tbody>
                {
                    emps.map((data) =>{
                        return <tr key={data.No}>
                                    <td>{data.No}</td>
                                    <td>{data.Name}</td>
                                    <td>{data.Address}</td>
                               </tr>
                    })
                }
            </tbody>
        </table>
    </div>
  )
}

export default Dashboard