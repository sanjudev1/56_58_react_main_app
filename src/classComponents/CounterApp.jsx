import React from "react"

class CounterApp extends React.Component{
     constructor(){
       this.state={
      count:0
    }
     }
     increment=()=>{
      this.setState({count:this.state.count+1})
    }

    decrement=()=>{
      this.setState({count:this.state.count-1})
    }
   
 render(){
    return(
       <div style={{margin:"10%"}}>
        <h1>Counter App</h1>
       <div style={{display:"flex"}}>
         <button onClick={this.decrement}>decrement</button>
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment}>increment</button>
       </div>
       </div>
    )
 }
}
export default CounterApp