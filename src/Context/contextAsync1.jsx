import React, { createContext, useState, useEffect } from 'react'

export const TodoContext1 = createContext()

export function ContextAsync1({ children }) {
  const [data, setData] = useState([])
  const API = "https://695e01c42556fd22f677041a.mockapi.io/Application"

  async function getUser() {
    try {
      const res = await fetch(API)
      const result = await res.json()
      setData(result)
    } catch (error) {
      console.error("Fetch error:", error)
    }
  }

  async function addUser({ name, age }) {
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age, status: false })
      })
      const newUser = await res.json()
      setData(prev => [...prev, newUser])
    } catch (error) {
      console.error(error)
    }
  }

  async function deleteUser(id) {
    try {
      await fetch(`${API}/${id}`, { method: "DELETE" })
      setData(prev => prev.filter(e => e.id !== id))
    } catch (error) {
      console.error(error)
    }
  }

  async function editUser({ id, name, age }) {
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age })
      })
      const updated = await res.json()
      setData(prev => prev.map(e => (e.id === id ? updated : e)))
    } catch (error) {
      console.error(error)
    }
  }

  async function checkUser(id) {
    const user = data.find(e => e.id === id)
    if (!user) return
    try {
      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...user, status: !user.status })
      })
      const updated = await res.json()
      setData(prev => prev.map(e => (e.id === id ? updated : e)))
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    getUser()
  }, [])

  return (
    <TodoContext1.Provider value={{ data, getUser, addUser, deleteUser, editUser, checkUser }}>
      {children}
    </TodoContext1.Provider>
  )
}
