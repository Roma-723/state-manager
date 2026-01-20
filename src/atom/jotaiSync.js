import { atom } from "jotai";


export const data = atom([
  { id: 1, name: "Usufjon", email: "usufjon@gmail.com", status: false },
  { id: 2, name: "MuhammadUmar", email: "usufjon@gmail.com", status: false },
  { id: 3, name: "Abubakr", email: "usufjon@gmail.com", status: false },
  { id: 4, name: "Abdulloh", email: "usufjon@gmail.com", status: false }
])


export const deleteUser = atom(null, (get, set, id) => {
  const datas = get(data)
  const newData = datas.filter((e) => e.id !== id)
  set(data, newData)
})
export const addUser = atom(null, (get, set, {nameAdd,emailAdd}) => {
  const datas = get(data)
  const newUser = {
    id: Date.now(),
    name: nameAdd,
    email: emailAdd,
    status: false
  }
    set(data,[ ...datas, newUser])
})

export const checkUser = atom(null, (get, set, id) => {
  const datas = get(data)
  const newData = datas.map((e)=>{
     if(e.id==id){
        return{
          ...e,
          status: !e.status
        }
     }
     return e
  })
  set(data, newData)
})

export const editUser = atom(null, (get, set, {nameEdit,emailEdit,idx}) => {
  const datas = get(data)
  const newData = datas.map((e)=>{
     if(e.id==idx){
        return{
          ...e,
          name: nameEdit,
          email: emailEdit
        }
     }
     return e
  })
  set(data, newData)
})
