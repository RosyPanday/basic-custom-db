import { setOfUsedIds } from "./checkExisting.js";
import { lastUpdated } from "./userMap.js";

function checkUser_AddTask(userobj, newtask){
    if(setOfUsedIds.has(userobj.id)) {
             if(userobj.task.has(newtask)) {
                 console.log("existing task, unable to add ");
              } else {
                      userobj.task.add(newtask);
                       userobj[lastUpdated] = Date.now();
             }
    } else {
        console.log("user not found, or the written task already exists");
    }
   
}
export {checkUser_AddTask};