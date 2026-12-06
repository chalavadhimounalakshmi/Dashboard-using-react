import React from "react";
import ReactDom from "react-dom/client";
let mystylingone={
    color:"red",
    backgroundColor:"black",
    textAlign:"center",
    
}
class MainSec extends React.Component{
    render(){
    return(
        <>
        <h1 style={mystylingone}>I am Main Section</h1>
        
        </>

    )
}
}export default MainSec;