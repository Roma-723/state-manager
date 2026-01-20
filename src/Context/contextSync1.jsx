import React, { createContext, useState } from 'react'

export const TodoContext = createContext()

export function ContextSync1({ children }) {
    const [data, setData] = useState([
        { id: 1, name: "Karimov Usufjon", age: 22, status: false },
        { id: 2, name: "Muhammad", age: 21, status: false },
        { id: 3, name: "Name", age: 20, status: false }
    ])

    const deleteUser = (id) => {
        setData(data.filter((e) => e.id !== id))
    }

    const checkUser = (id) => {
        setData(data.map((e) => {
            if (e.id == id) {
                return {
                    ...e,
                    status: !e.status
                }
            }
            return e
        }))
    }
    const editUser = ({ idx, nameEdit, ageEdit }) => {
        setData(data.map((e) => {
            if (e.id == idx) {
                return {
                    ...e,
                    name: nameEdit,
                    age: ageEdit
                }
            }
            return e
        }))
    }


    const addUser = ({ nameAdd, ageAdd }) => {
        setData(prev => [
            ...prev,
            {
                id: Date.now(),
                name: nameAdd,
                age: ageAdd,
                status: false
            }
        ])
    }


    return (
        <TodoContext.Provider value={{ data, deleteUser, checkUser, editUser, addUser }}>
            {children}
        </TodoContext.Provider>
    )
}
