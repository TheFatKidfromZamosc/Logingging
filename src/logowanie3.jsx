import React from "react";
import './logowanie3.css';
import logo from './assets/logo2.png';
import { useState } from "react";
  
const Logowanie3 = () =>{
    function checkLog(){
        if(!mail.includes('@') && !mail.includes('.')){
            return(alert("Bledny e-mail"));
        } else{
            alert("Witaj "+ mail + " !");
        }
    }
    
    const [mail, setMail] = useState("");

 
  return(<>
        <div id="containter">

             
           <div id='logo2'>
                 <img src={logo} alt="logoGoogle"/>
              </div>
        <div id="lvl1">
                  <h2 id="loggg">Zaloguj się</h2>
          <form id="log">
            <input type="email" id="email" placeholder="Adres e-mail" onChange={e => setMail(e.target.value)} />
             </form>

        </div>
          <div id="lvl2">
                  <h4 id="Gmail">Otwórz Gmaila</h4>
       
           <a href="#" id="forgor">Nie pamiętam hasła</a>

          </div>
            <div id="disclamer">
        To nie Twój komputer? Aby zalogować się prywatnie, użyj trybu gościa. Dowiedz się więcej o używaniu trybu gościa
            </div>
        <div id="buttons">
        <a href="#">Utwórz konto</a>
            <button onClick={() =>checkLog()} > Dalej</button>
          </div>
        </div>
        
         
 </>)

}

export default Logowanie3;