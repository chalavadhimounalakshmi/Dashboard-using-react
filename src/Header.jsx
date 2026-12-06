import React from "react";
import ReactDom from "react-dom/client";
let mystylingheader={
    color:"red",
    backgroundColor:"black",
    textAlign:"center"
};
class Header extends React.Component{
    render(){
    return(
        <>
        <h1 style={mystylingheader}>I am Header</h1>
        </>

    )
}
}export default Header;
