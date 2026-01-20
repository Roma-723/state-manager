import { observer } from 'mobx-react-lite'
import React, { useState } from 'react'
import { mobixSync } from './../../mobix/atom/mobixSync';
import Button from '@mui/material/Button';
import Switch from '@mui/material/Switch';
import { useNavigate } from 'react-router-dom';

const MobixSync = observer(() => {
  const label = { inputProps: { 'aria-label': 'Size switch demo' } };
  const [nameEdit, setNameEdit] = useState("")
  const [emailEdit, setEmailEdit] = useState("")
  const [nameAdd, setNameAdd] = useState("")
  const [emailAdd, setEmailAdd] = useState("")
  const [idx, setIdx] = useState(null)
  const [modalEdit, setModalEdit] = useState(false)
  const navigate = useNavigate()




  function handlOpen(e) {
    setEmailEdit(e.email)
    setNameEdit(e.name)
    setIdx(e.id)
    setModalEdit(true)
  }


  return (
    <div>
      <div>
        <input className='w-60 rounded-[5px] pl-3 ml-5 w-200 text-center ml-70 h-10 border-1 outline-none border-b-stone-600' placeholder='name' value={nameAdd} onChange={(e) => setNameAdd(e.target.value)} type="text" /> <br />
        <input className='w-60 ml-5 rounded-[5px] w-200 text-center ml-70 pl-3 mt-5 h-10 border-1 border-b-stone-700' placeholder='email' value={emailAdd} onChange={(e) => setEmailAdd(e.target.value)} type="text" /> <br />
        <button className='bg-[green] w-200 text-white ml-70 mt-5 mb-5 h-10 rounded-[5px]' onClick={()=> mobixSync.addUser({nameAdd, emailAdd})}>add</button>
      </div>
      {modalEdit && (
        <div className='bg-white w-70 h-60 ml-150 top-50 left-140 shadow rounded-[5px]'>
          <p className='font-bold text-2xl text-center pt-5'>User</p>
          <input className='w-60 rounded-[5px] pl-3 ml-5 h-10 border-1 outline-none border-b-stone-600' value={nameEdit} onChange={(e) => setNameEdit(e.target.value)} type="text" />
          <input className='w-60 ml-5 rounded-[5px] pl-3 mt-5 h-10 border-1 border-b-stone-700' value={emailEdit} onChange={(e) => setEmailEdit(e.target.value)} type="text" />
          <button className='bg-[red] text-white px-5 py-1 rounded-[5px] ml-6' onClick={() => setModalEdit(false)} >cancel</button>
          <button className='bg-blue-700 text-white px-5 py-1 rounded-[5px] ml-20 mt-5' onClick={() => mobixSync.editUser({ idx, nameEdit, emailEdit }, setModalEdit(false))} >edit</button>
        </div>
      )}
      <div className='flex justify-center flex-wrap gap-10'>
        {mobixSync.data.map((e) => (
          <div
            key={e.id}
            className="w-110 h-60 shadow   rounded-[12px] p-4">
            <p className="font-bold text-center text-2xl">{e.name}</p>
            <p className="text-neutral-500 text-xl text-center mt-2">
              Email: {e.email}
            </p>
            <div className="flex justify-center mt-3">
              <span className={`px-4 py-1 rounded-full text-sm font-semibold ${e.status ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`} > {e.status ? "Active" : "Inactive"} </span>
            </div>
            <div className="flex gap-3 mt-8 items-center justify-center">
              <Button variant="outlined" color="error" onClick={() => mobixSync.deleteUser(e.id)}>DELETE</Button>
              <button className="bg-black text-white h-9 px-5 rounded-[6px]" onClick={() => handlOpen(e)}>EDIT</button>
              <Button onClick={() => navigate(`/getbyidsyncmobix/${e.id}`)} variant="outlined">INFO</Button>
              <Switch checked={e.status} onChange={() => mobixSync.checkUser(e.id)} />
            </div>
          </div>
        ))}

      </div>
    </div>
  )
})

export default MobixSync
