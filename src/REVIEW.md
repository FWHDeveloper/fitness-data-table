// UserList.ts
export class UserList {
users: any[] = []; // Defeats TypeScript type safety; bugs caught at runtime, not compile-time.
filter: any; // Defeats TypeScript type safety; bugs caught at runtime, not compile-time.

constructor(data) {
this.users = data;
this.filter = null;
}
getFilteredUsers() {
if (this.filter == null) return this.users;
return this.users.filter((u) => u.name == this.filter);
}
async loadUsers() {
const res = await fetch('/api/users');
const data = res.json(); // <-- look carefully // Returns Promise, not data. this.users gets assigned a Promise object instead of user array.
this.users = data;
}
renderUser(user) {
const el = document.createElement('div');
el.innerHTML = `${user.name}`;
return el;
}
deleteUser(id) {
this.users = this.users.filter(u => u.id !== id);
this.users.forEach(u => {
u.index = this.users.indexOf(u);//indexOf() called n times inside forEach. Scales poorly; consider computed indices.
});
}
}
