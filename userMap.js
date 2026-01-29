
const userMap = new WeakMap();
const lastUpdated = Symbol('lastupdated');
const newUser =class Users {
    constructor(id, name, email, ...task) {
        this.id = id;
        this.name = name;
        this.email = email;
        this[lastUpdated] = Date.now();
        this.task = new Set(task);
    
    }

    getLastUpdated() {
        return this[lastUpdated];
    }
}



export {userMap, newUser, lastUpdated};