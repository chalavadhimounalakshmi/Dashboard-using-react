//export
let myName="hero";
let lastName="Zero"
let midName="Inno"
export default myName; //default export
export {lastName}
export {midName}
////concised
//// export{lastName,midName}

//2.using function
// function add(){
//     let a=10;
//     let b=20;
//     return `sum=${a+b}`;

// }
// function sub(a,b){
//     return `sub=${a-b}`;
// }

// function mult(a,b){
//     return `mult=${a*b}`;
// }

// function div(a,b){
//     return `div=${a%b}`;
// }
// export default add;
// export {sub,mult,div}


//multiple components
// import React from 'react';
// import ReactDom from 'react-dom/client'
// function ExportAndImports(){
//     return(
//         <>
//         <h1>I am ExportAndImports</h1>
//         </>
//     )
// }

// function Hero(){
//     return(
//         <>
//         <h1>I am Hero</h1>
//         </>
//     )
// }
// class Zero extends React.Component{
//     render(){
//         return(
//             <>
//             <h1>I am  Zero</h1>
//             </>
//         )
//     }
// }
// export default ExportAndImports;
// export {Hero,Zero};
