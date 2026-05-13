// UserList.ts
export class UserList<T> {
  users: T[] = [];
  filter: keyof T | null;

  constructor(data: T[]) {
    this.users = data;
    this.filter = null;
  }
  getFilteredUsers() {
    if (this.filter == null) return this.users;
    return this.users.filter((u) => u[this.filter!] == this.filter);
  }
  async loadUsers() {
    const res = await fetch('/api/users');
    const data = await res.json();
    this.users = data;
  }
  renderUser(user: T) {
    const el = document.createElement('div');
    el.innerHTML = `${(user as any).name}`;
    return el;
  }
  deleteUser(id: number) {
    this.users = this.users.filter((u) => (u as any).id !== id);
    this.users.forEach((u) => {
      (u as any).index = this.users.indexOf(u);
    });
  }
}
