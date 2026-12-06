import React from "react";
import ReactDom from "react-dom/client";
let mystylingfooter={
    color:"red",
    backgroundColor:"black",
    textAlign:"center"
};
function Footer (){
    return (
        <>
        <h1 style={mystylingfooter}>Footer Section</h1>
        </>
    )
}
export default Footer;
