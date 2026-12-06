import React from "react";
import ReactDom from "react-dom/client";
let mystylingone={
    color:"red",
    backgroundColor:"yellow"
}
class Compone extends React.Component{
    render(){
    return(
        <>
        <h1 style={mystylingone}>I am Componet One</h1>
        </>

    )
}
}export default Compone;
