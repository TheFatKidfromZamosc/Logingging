import React from "react";
import logo from './assets/logo.png';
import './logowanie1.css'
import { useState } from "react";
const Logowanie1 = () =>{
  const [password, setPassword] = useState("");
  const [passwordAgain, setPasswordAgain] = useState("");
  const [mail, setMail] = useState("");
  
  function checkLog(){
    if(!mail.includes('@') && !mail.includes('.')){
      return(alert("Bledny e-mail"));
    }else{
      if(password ==passwordAgain)
      alert("Witaj " + mail + " !")
      else{
        alert("Bledne haslo")
      }
    }
  }
 
  return(<>
    <div className='containter'>
      <div id='logo1'>
        <img src={logo} alt="logoAternos"/>
       </div>
       <h1>Zaloguj się</h1>
       <div className='logowanie1'>
          <form >

            <input type="email" id="mail" placeholder="Adres e-mail" onChange={e => setMail(e.target.value)} />
             <input type="password" id="password" onChange={e => setPassword(e.target.value)} placeholder="Hasło" />
              <input type="password" id="password1" onChange={e => setPasswordAgain(e.target.value)} placeholder="Powtórz Hasło" />
              <button type="button" id="but" onClick={() => checkLog()} >Zaloguj się</button>
          </form>
          
        
            </div>
      </div>
 </>)

}
    


export default Logowanie1;