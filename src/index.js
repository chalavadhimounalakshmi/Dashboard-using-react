////first way--> dom manipulation
////created h1 element using dom by using js
////adding content to the 
//let elem=document.createElement("h1"); //<h1></h1>
////adding Content to the element
//elem.innerText="Welcome To react using index.js--DOM manipulation"
////accessing div element-->which has id root
//document.getElementById("root").appendChild(elem);

// ////second way--> using react and react-dom
// let React=required("react");
// let ReactDom=require("react-dom");//render
// ReactDom.render(<h1>Welcome to React Uisng React and React-Dom</h1>,document.getElementById("root"),
// ()=>{console.log("I am a CallBack Function")});  //1:28

//concised version 
// import React from  "react";
// import ReactDom from  "react-dom/client";
// ReactDom.createRoot(document.getElementById("root")).render(<h1>Welcome to React using CreateROOT</h1>,);


// multiple  html lines dont support in render for that we use rap in jsx elements
// //1.wrap using array
// import React from  "react";
// import ReactDom from  "react-dom/client";
// ReactDom.createRoot(document.getElementById("root")).render([(<h1>Welcome to React using CreateROOT</h1>,
// <h2>This is The Begining </h2>,
// <p>so We Need to wrap it in array other elements
// </p>),
// ])

//
// //2.wrap using div
// import React from  "react";
// import ReactDom from  "react-dom/client";
// ReactDom.createRoot(document.getElementById("root")).render(
// <div>
//  <h1>Welcome to React using CreateROOT</h1>,
// <h2>This is The Begining </h2>,
// <p>so We Need to wrap it in array other elements
// </p>
// </div>);

// //2.wrap using fragment tags
// import React from  "react";
// import ReactDom from  "react-dom/client";
// ReactDom.createRoot(document.getElementById("root")).render(
// <React.Fragment>
//  <h1>Welcome to React using CreateROOT</h1>,
// <h2>This is The Begining </h2>,
// <p>so We Need to wrap it in array other elements
// </p>
// </React.Fragment>);

// //2.shortend form wrap using fragment tags
// import React from  "react";
// import ReactDom from  "react-dom/client";
// ReactDom.createRoot(document.getElementById("root")).render(
// <>
//  <h1>Welcome to React using CreateROOT</h1>,
// <h2>This is The Begining </h2>,
// <p>so We Need to wrap it in array other elements
// </p>
// </>);

// //2.use js code within the jsx file
// import React from  "react";
// import ReactDom from  "react-dom/client";
// let myname="INNO"
// ReactDom.createRoot(document.getElementById("root")).render(
// <>
//  <h1>Good Morning,{myname}</h1>,

// </>);

//Task-1
// import React from "react";
// import ReactDom from "react-dom/client";
// let fname="hero";
// let 

//2.content editable
// import React from  "react";
// import ReactDom from  "react-dom/client";

// ReactDom.createRoot(document.getElementById("root")).render(
// <>
//  <h1 contentEditable="true">Welcome to React Using CreateROOT</h1>,
//  </>
// );

// //2.adding  external css task2
// import React from  "react";
// import ReactDom from  "react-dom/client";
// import'./index.css';

// ReactDom.createRoot(document.getElementById("root")).render(
// <>
//  <h1 id="heading">Welcome To React</h1>
//  <div className="imgDiv">
//     <img src="https://picsum.photos/200/300" alt="random thing"/>
//  </div>
//  <p>This Is Just to learn How To Add css here im not teaching CSS </p>
//  </>
// );

// //2.adding  internal css task2
// import React from  "react";
// import ReactDom from  "react-dom/client";
// //js object-->css object
// let headingobj={
    
//     color:"blue",
//     backgroundcolor:"red",
//     textalign: "center",
//     fontfamily: "'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif",
// };



// ReactDom.createRoot(document.getElementById("root")).render(
// <>
//  <h1 style={headingobj}>Welcome To React</h1>
//  <div className="imgDiv">
//     <img src="https://picsum.photos/200/300" alt="random thing"/>
//  </div>
//  <p>This Is Just to learn How To Add css here im not teaching CSS </p>
//  </>
// );

//2.adding  inline  css task2
// import React from  "react";
// import ReactDom from  "react-dom/client";
// //js object-->css object
// let headingobj={
//     color:blue
    
   
// };



// ReactDom.createRoot(document.getElementById("root")).render(
// <>
//  <h1 style={{color:"blue"}}>Welcome To React</h1>
//  <div className="imgDiv">
//     <img src="https://picsum.photos/200/300" alt="random thing"/>
//  </div>
//  <p>This Is Just to learn How To Add css here im not teaching CSS </p>
//  </>
// );



//react dashboard task

import React from "react";
import * as ReactDom from "react-dom/client";
import "./task1.css";

// Variables
let greet = "";
let message = "";
let emoji = "";
let styling = {};
let period = "";

const cd = new Date();
// let time = cd.getHours();
let time=23;

// Greeting based on current time
if (time >= 5 && time < 12) {
    greet = "Good Morning!";
    message = "Wake up with a smile. Today is full of new possibilities!";
    emoji = "🌅";
    period = "MORNING VIBES";
    styling = {
        background: "linear-gradient(135deg, #fff1d6, #ffc078)",
        color: "#713f12"
    };
}
else if (time >= 12 && time < 17) {
    greet = "Good Afternoon!";
    message = "Keep going! Your hard work will create beautiful results.";
    emoji = "☀️";
    period = "AFTERNOON ENERGY";
    styling = {
        background: "linear-gradient(135deg, #dbeafe, #93c5fd)",
        color: "#1e3a8a"
    };
}
else if (time >= 17 && time < 21) {
    greet = "Good Evening!";
    message = "Take a breath, relax, and enjoy the beautiful moments.";
    emoji = "🌇";
    period = "EVENING RELAX";
    styling = {
        background: "linear-gradient(135deg, #fce7f3, #c4b5fd)",
        color: "#581c87"
    };
}
else {
    greet = "Good Night!";
    message = "Leave your worries behind. Tomorrow is a fresh beginning.";
    emoji = "🌙";
    period = "NIGHT MODE";

    styling = {
        background: "linear-gradient(135deg, #141E30, #243B55)",
        color: "#ffffff"
    };
}

// Date and time
let date = cd.toDateString();

let currentTime = cd.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
});

// Render
ReactDom.createRoot(document.getElementById("root")).render(

    <div className="main-container" style={styling}>

        <header className="header">
            <div className="logo">MY DAY<span>.</span></div>
            <p>YOUR PERSONAL DAILY COMPANION</p>
        </header>

        <div className="card">

            <div className="period">{period}</div>

            <div className="emoji">{emoji}</div>

            <h1>{greet}</h1>

            <p className="message">{message}</p>

            <div className="divider"></div>

            <div className="details">

                <div className="detail-box">
                    <span>📅</span>
                    <h4>DATE</h4>
                    <p>{date}</p>
                </div>

                <div className="detail-box">
                    <span>⏰</span>
                    <h4>TIME</h4>
                    <p>{currentTime}</p>
                </div>

            </div>

            <button
                onClick={() => alert("Keep smiling! Have a wonderful day! ")}
            >
                MAKE TODAY AMAZING ✨
            </button>

        </div>

        <footer>
            Designed with using React and CSS
        </footer>

    </div>
);



//using component code
// import React from "react";
// import ReactDom from "react-dom/client";
// import App from "./App";
// ReactDom.createRoot(document.getElementById("root")).render(
//     <React.StrictMode>
//     <App/>
//     </React.StrictMode>
// );



