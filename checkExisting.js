import { userMap } from "./userMap.js";

const userobjArray=[];

const setOfUsedIds= new Set();
const setOfUsedEmails = new Set();

function checkExisting(userobj) {
   
    if(!setOfUsedIds.has(userobj.id) && !setOfUsedEmails.has(userobj.email)) {
        userMap.set(userobj,userobj);
        setOfUsedIds.add(userobj.id);
        setOfUsedEmails.add(userobj.email);
        userobjArray.push(userobj);
        
    
     } else {
        console.log(`User with ID: ${userobj.id} or Email: ${userobj.email} already exists.`);
     }
  
}

export {checkExisting,userobjArray,setOfUsedEmails,setOfUsedIds};