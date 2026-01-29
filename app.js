import { newUser } from "./userMap.js";
import { checkExisting, userobjArray } from "./checkExisting.js";
import { checkUser_AddTask } from "./checkUserAddTask.js";
import { showDB } from "./showDb.js";
import { remindPending24hrs } from "./remindEveryHour.js";


const user1= new newUser(1, "John Doe", "john@example.com", "complete A");

const user2= new newUser(2, "Jane Smith", "jane@example.com", "complete B");

checkExisting(user1);
checkExisting(user2);

checkUser_AddTask(user1, "complete C");


showDB();

remindPending24hrs(userobjArray);










