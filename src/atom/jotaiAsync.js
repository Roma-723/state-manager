import { atom } from "jotai"


const API = "https://695e01c42556fd22f677041a.mockapi.io/Application"

export const userAtom = atom([])

export const getUser = atom(
  null, async (get, set) => {
    try {
      const res = await fetch(API)
      const data = await res.json()
      set(userAtom, data)
    } catch (error) {
      console.error(error);
    }
  }
)


export const deleteUser = atom(null, async (get, set, id) => {
  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    })
    set(getUser)
  } catch (error) {
    console.error(error);

  }
})



export const checkUser = atom(null, async (get, set, e) => {
  try {
    await fetch(`${API}/${e.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...e, status: !e.status })
    })
    set(getUser)
  } catch (error) {
    console.error(error);

  }
})




export const editUser = atom(null, async (get, set, { imgEdit, nameEdit, idx, emailEdit }) => {
  try {
    await fetch(`${API}/${idx}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: nameEdit, email: emailEdit, img: imgEdit })
    })
    set(getUser)
  } catch (error) {
    console.error(error);

  }
})




export const addUser = atom(null, async (get, set, { imgAdd, nameAdd, emailAdd }) => {
  try {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: nameAdd, email: emailAdd, img: imgAdd })
    })
    set(getUser)
  } catch (error) {
    console.error(error);

  }
})



export const getUserById = atom(
  null,
  async (get, set, id) => {
    try {
      const res = await fetch(`${API}/${id}`);
      const data = await res.json();
      return data;
    } catch (error) {
      console.error(error);
    }
  }
);

