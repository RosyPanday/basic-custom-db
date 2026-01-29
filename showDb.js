import { userobjArray } from "./checkExisting.js";
import { userMap } from "./userMap.js";

function showDB() {
     for (let user of userobjArray) {
          console.log(userMap.get(user));
     }
} 


export {showDB};