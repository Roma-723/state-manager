import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addUser, checkUser, deleteUser, editUser } from '../../reducers/syncSlice'
import { Link } from 'react-router-dom'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
const Sync = () => {
  const dispatch = useDispatch()
  const { data } = useSelector(state => state.sync)

  const [search, setSearch] = useState("")
  const [nameAdd, setNameAdd] = useState("")
  const [nameEdit, setNameEdit] = useState("")
  const [modalEdit, setModalEdit] = useState(false)
  const [idx, setIdx] = useState(null)
  const [select, setSelect] = useState("All")

  function handleOpen(user) {
    setNameEdit(user.name)
    setIdx(user.id)
    setModalEdit(true)
  }

  function handleEdit() {
    dispatch(editUser({ id: idx, name: nameEdit }))
    setModalEdit(false)
  }

  return (
    <div>
      <input placeholder='search' className='border-1 border-b-black h-10 pl-2 rounded-xl' type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
      <select value={select} onChange={(e) => setSelect(e.target.value)}>
        <option value="All">All</option>
        <option value="active">active</option>
        <option value="">inactive</option>
      </select>
      {modalEdit && (
        <div>
          <input
            type="text"
            value={nameEdit}
            onChange={(e) => setNameEdit(e.target.value)}
          />
          <button onClick={handleEdit}>edit</button>
        </div>
      )}

      <input
        type="text" className='border-1 border-b-black h-10 pl-2 rounded-xl' placeholder='name'
        value={nameAdd}
        onChange={(e) => setNameAdd(e.target.value)}
      />
      <button onClick={() => dispatch(addUser(nameAdd))}>add</button>

      <div className='flex gap-5 flex-wrap'>
        {data.filter((e) => e.name.toLowerCase().includes(search.toLowerCase())).filter((e) => {
          if (select == "All") {
            return true
          }
          else if (select == "active") {
            return e.status == true
          }
          else {
            return e.status == false
          }
        }).map((e) => (
          <div className='w-80  h-50 shadow mt-20' key={e.id}>
            <p className='text-center pt-3 text-3xl font-bold'>{e.name}</p>
            <div className='flex justify-around items-center mt-10'>
              <Button variant="outlined" color="error" onClick={() => dispatch(deleteUser(e.id))} >delete</Button>
              <button className='bg-blue-500 text-white px-5 h-10 rounded-[5px]' onClick={() => handleOpen(e)}>edit</button>
              <Link to={`/getbyidsync/${e.id}`}><button className='bg-gray-600 text-white px-5 h-10 rounded-[5px]'>info</button></Link>
              <input type="checkbox" className='w-5 h-5' checked={Boolean(e.status)} onChange={() => dispatch(checkUser(e.id))} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Sync
