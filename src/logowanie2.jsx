import React from "react";
import './logowanie2.css';
import logo from './assets/logo1.png';

import PasswordChecklist from "react-password-checklist";
import { useState } from "react";
    const Logowanie2 = () =>{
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
    const [password, setPassword] = useState("");
    const [passwordAgain, setPasswordAgain] = useState("");
    const [mail, setMail] = useState("");
 
  return(<>
 
      <div id='logo1'>
        <img src={logo} alt="logoAternos"/>
       </div>
       <h3>Poczta Onet - bezpieczne logowanie</h3>
       <h5>przy pomocy konta Onet</h5>
       <div className='logowanie1'>
        <div className="aboveMial">
          <a>Adres email</a>
           <a href="#" id="pass">Nie pamiętam hasła</a>
        </div>
          <form >

            <input type="email" id="mail" placeholder="Adres e-mail" onChange={e => setMail(e.target.value)} />
             <input type="password" id="password" onChange={e => setPassword(e.target.value)} placeholder="Hasło" />
              <input type="password" id="password1" onChange={e => setPasswordAgain(e.target.value)} placeholder="Powtórz Hasło" />
              <button type="button" id="Dalej" onClick={() => checkLog()} >DALEJ</button>
          </form>
      </div>
          <div id="Box">
            <h4>NIE MASZ JESZCZE KONTA?</h4>
          </div>
            <button id="Zarejestruj">Zarejestruj się</button>
         
 </>)

}

export default Logowanie2;