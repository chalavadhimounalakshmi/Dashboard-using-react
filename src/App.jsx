//class component code

// import React from "react";
// import ReactDom from "react-dom/client";
// class App extends React.Component{
//     render(){
//         return (
//             <>
//             <h1>Welcome To react components</h1>
//             <p>Here We are Using Class Components</p>
//             </>
//         )
//     }

// }
// export default App;    

//functional  omponent code

// import React from "react";
// import ReactDom from "react-dom/client";
// function App(){
//     return(
//         <>
//         <h1>Welcome To React Components</h1>
//         <h2>Here We Are Using Functional Component</h2>
//         </>
//     )
// }
// export default App;             

//component 1
// import React from "react";
// import ReactDom from "react-dom/client";
// import Compone from "./Compone";
// import CompTwo from "./CompTwo";
// function App(){
//     return(
//         <>
//         <Compone/>
//         <CompTwo/>
//         <CompTwo/>
//         </>
//     )
// }
// export default App;             

// //Example for main,header,footer
// import React from "react";
// import ReactDom from "react-dom/client";
// import MainSec from "./Mainsec";
// import Header from "./Header";
// import Footer from "./Footer";
// function App(){
//     return(
//         <>
//         <Header/>
//         <MainSec/>
//         <Header/>
//         <Footer/>
//         </>
//     )
// }
// export default App;  

//
import React from 'react';
import ReactDom from 'react-dom/client'
import myName from './ExportsAndImports';
import {lastName} from './ExportsAndImports';
import {midName} from './ExportsAndImports'
function App(){
    return(
        <>
        <h1>My name Is {myName}</h1>
        <h2>My last name is {lastName}</h2>
        <h3>My Mid Name is {midName}</h3>
        </>
    )
}
export default App;

//using function
// import React from 'react';
// import ReactDom from 'react-dom/client'
// import add,{sub,mult,div} from "./ExportsAndImports";
// let ans=add();
// let subans=sub(50,10);
// let multans=mult(10,20);
// let divans=div(2,10);
// function App(){
//     return (
//         <>
//         <h1>{ans}</h1>
//         <h1>{subans}</h1>
//         <h1>{multans}</h1>
//         <h1>{divans}</h1>
//         </>

// )
// }
// export default App;

// //using multuple 
// import React from 'react';
// import ReactDom from 'react-dom/client'

// import ExportAndImports,{Hero,Zero} from './ExportsAndImports';
// function App(){
//     return (
//         <>
//         <ExportAndImports/>
//         <Hero/>
//         <Zero/>
//         </>
//     )
// }
// export default App;


