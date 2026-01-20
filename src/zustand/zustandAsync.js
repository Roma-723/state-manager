import { create } from "zustand";

const API = "https://695e01c42556fd22f677041a.mockapi.io/Application";

export const useZustandAsync = create((set) => ({
  data: [],
  user: {},

  // GET ALL
  getUsers: async () => {
    const res = await fetch(API);
    const data = await res.json();
    set({ data });
  },

  // ADD
  addUser: async ({ name, email, img }) => {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        img,
        status: false,
      }),
    });
    const newUser = await res.json();
    set((state) => ({ data: [...state.data, newUser] }));
  },

  // DELETE
  deleteUser: async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    set((state) => ({
      data: state.data.filter((u) => u.id !== id),
    }));
  },

  // CHECK STATUS
  checkUser: async (user) => {
    const updated = { ...user, status: !user.status };
    const res = await fetch(`${API}/${user.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    const data = await res.json();
    set((state) => ({
      data: state.data.map((u) => (u.id === user.id ? data : u)),
    }));
  },

  // EDIT
  editUser: async ({ id, name, email, img }) => {
    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, img }),
    });
    const data = await res.json();
    set((state) => ({
      data: state.data.map((u) => (u.id === id ? data : u)),
    }));
  },

  // GET BY ID
  getById: async (id) => {
    const res = await fetch(`${API}/${id}`);
    const data = await res.json();
    set({ user: data });
  },
}));
