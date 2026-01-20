import { create } from "zustand";

const useZustandSync = create((set) => ({
  data: [
    { id: 1, name: "Ali", email: "ali@mail.com", status: false },
    { id: 2, name: "Umar", email: "umar@mail.com", status: false },
  ],

  addUser: ({ name, email }) =>
    set((state) => ({
      data: [
        ...state.data,
        { id: Date.now(), name, email, status: false },
      ],
    })),

  deleteUser: (id) =>
    set((state) => ({
      data: state.data.filter((e) => e.id !== id),
    })),

  editUser: (id, name, email) =>
    set((state) => ({
      data: state.data.map((e) =>
        e.id === id ? { ...e, name, email } : e
      ),
    })),

  checkUser: (id) =>
    set((state) => ({
      data: state.data.map((e) =>
        e.id === id ? { ...e, status: !e.status } : e
      ),
    })),
}));

export default useZustandSync;
