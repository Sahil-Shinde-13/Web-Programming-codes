import { Component } from "react";
import "./bootstrap.min.css"

class App extends Component{
  state = {products:[]};

  componentDidMount(){
    var helper = new XMLHttpRequest();
    helper.onreadystatechange = () =>{
      if(helper.readyState == 4 && helper.status == 200){
        var product = JSON.parse(helper.responseText);

       this.setState({ products: product.products });
      } 
    }
    helper.open("GET", "https://dummyjson.com/products");
    helper.send();
  }
  
  render(){
    return <div>
      <h1>Product Information</h1>
      <br />
      <br />
        <table className="table table-bordered">
            <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Thumbnail</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {this.state.products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>
                  <img src={product.thumbnail} alt={product.title} width="60" height="60"/>
                </td>
                <td>{product.price} INR</td>
              </tr>
            ))}
          </tbody>
        </table>
    </div>
  }
}


export default App;