import { Component } from "react";

class Test extends Component{
    state = {count: 0};

    countUpdate = () =>{
        this.setState((prev) => ({ count: prev.count + 1 }));
    }

    render(){
        return <div>
            <h1>Count: {this.state.count}</h1>
            <button onClick={this.countUpdate}>Add</button>
       
        </div>
    }
}

export default Test;