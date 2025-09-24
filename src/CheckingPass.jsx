import React from "react";


const CheckMail = (mail) =>{
   
    if (!mail.includes('@') && !mail.includes('.')) {
     return false;
    }
    return true;
   
}

export default CheckMail;