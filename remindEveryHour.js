import { userobjArray } from "./checkExisting.js";
function remindPending24hrs(userobjArray){
    const now = Date.now();
    const twentyFourHoursAgo = Date.now() - 24 * 60 * 60 * 1000;

    for (let user of userobjArray) {
        const lastUpdated = user.getLastUpdated();
        if (lastUpdated < twentyFourHoursAgo) {
            console.log(`hello${user.name} , you have pending task since 24 hours ago.`);
        }
    }
}

setInterval(() => {
    remindPending24hrs(userobjArray);
}, 60*60*1000); // Check every hour

export {remindPending24hrs};