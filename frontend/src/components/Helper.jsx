import {BrowserRouter as Router, Routes, Route,Link,useParams,useNavigate} from 'react-router-dom'

function Helper(){

    return(
        <>
         <Link to="/">Start</Link>
    <Link to="/home">Home</Link>
    <Link to="/groceries">Groceries</Link>
    <Link to="/fashion">Fashion</Link>
    <Link to="/circle">Circle</Link>
    <Link to="/loom">Loom</Link>
    <Link to="/cart">Cart</Link>
    <Link to="/also">Also</Link>

        </>
    )
}

export default Helper;



//  function Helper() {
//     const password = document.getElementById("password");
//     const bar = document.getElementById("bar");
//     const message = document.getElementById("message");
//     const reactLogo = document.getElementById("reactLogo");
//     password.addEventListener("input", () => {
//         const length = password.value.length;
//         if (length === 0){
//             bar.style.width ="0";
//             message.textContent ="Start typing....";
//     } else if (length < 5){
//         bar.style.width = "30%";
//         bar.style.background = "#ef4444";
//         message.textContent = "Weak password";
//     } else if (length < 9){
//         bar.style.width = "65%";

//     }
       

//     })

// }
// export default Helper

// import React, {useState} from 'react';


// function Helper() {
//     const [password, setPassword] = useState("");

//     const length = password.length;

//     let barWidth = "0%";
//     let barBackground = "transparent";
//     let messageText = "Start typing.....";

//     if(length ===0){
//         barWidth = "0%";
//         messageText = "Start typing....";
//     } else if (length <5){
//         barWidth = "30%";
//         barBackground= "#ef4444";
//         messageText = "Weak password";
//     } else if (length <9){
//         barWidth = "65%";
//         barBackground = "#eab308";
//     } else {
//         barWidth = "100%";
//         barBackground = "#22c55e";
//     }

//     return (
//         <>
//         <input type = "password"
//         value={password}
//         onChange={(e) =>
//             setPassword(e.target.value) }
//             placeholder="En"
//         />
//         </>
//     )
// }


export function Control (){
    return(
        <>
        <h4>Activate Windows</h4>
        </>
    )
    
    
}

export function Express (){
    return(
        <>
        <h4>J</h4>
        </>
    )
    
    
}
