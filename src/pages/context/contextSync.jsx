import React, { useContext, useState } from 'react'
import { TodoContext } from '../../Context/contextSync1'
import Switch from '@mui/material/Switch';
import { UserOutlined } from '@ant-design/icons';
import { Input } from 'antd';
import { useNavigate } from 'react-router-dom';


const ContextSync = () => {
  const { data, deleteUser, checkUser, editUser, addUser } = useContext(TodoContext)

  const [nameEdit, setNameEdit] = useState("")
  const [ageEdit, setAgeEdit] = useState("")

  const [nameAdd, setNameAdd] = useState("")
  const [ageAdd, setAgeAdd] = useState("")
  const [idx, setIdx] = useState(null)
  const [modalEdit, setModalEdit] = useState(false)
  const navigate = useNavigate()
    const [darkMode, setDarkMode] = useState(false)


  function handlOpen(e) {
    setAgeEdit(e.age)
    setNameEdit(e.name)
    setIdx(e.id)
    setModalEdit(true)
  }



  return (
    <div>
      <div>
        <Input value={nameAdd} onChange={(e) => setNameAdd(e.target.value)} size="large" placeholder="name" prefix={<UserOutlined />} />
        <Input size="large" value={ageAdd} onChange={(e) => setAgeAdd(e.target.value)} placeholder="email" prefix={<UserOutlined />} />
        <button className='w-373 rounded-[5px] text-white mt-3 mb-10 h-7 bg-blue-800' onClick={() => addUser({ nameAdd, ageAdd })} >add</button>
      </div>

      {modalEdit && (
        <div className='bg-white shadow w-70 h-50 rounded-2xl ml-150'>
          <input className='border-2 pl-3 h-10 rounded-[5px] w-60 ml-5 mt-2 border-b-gray-700' type="text" value={nameEdit} onChange={(e) => setNameEdit(e.target.value)} />
          <input className='border-2 pl-3 h-10 rounded-[5px] w-60 ml-5 mt-2 border-b-gray-700' type="text" value={ageEdit} onChange={(e) => setAgeEdit(e.target.value)} />
          <button className='bg-red-600 text-white h-8 w-16 rounded-[5px] ml-5 mt-5' onClick={() => setModalEdit(false)}>cancel</button>
          <button className='bg-green-600 text-white h-8 w-16 rounded-[5px] ml-27' onClick={() => editUser({ idx, nameEdit, ageEdit }, setModalEdit(false))}>edit</button>
        </div>
      )}
      <div className='flex justify-center gap-10 flex-wrap'>
       <div className={`min-h-screen p-5 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
  <div className="flex justify-end mb-4">
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-700 text-black dark:text-white"
    >
      {darkMode ? "Light Mode" : "Dark Mode"}
    </button>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
    {data.map(e => (
      <div key={e.id} className={`p-4 rounded shadow ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
        <h2 className="text-xl font-bold">{e.name}</h2>
        <p>Age: {e.age}</p>
        <p className={`${e.status ? 'text-green-400' : 'text-red-400'} font-bold`}>Status: {e.status ? "active" : "inactive"}</p>
        <div className="flex gap-2 mt-2">
          <button className="px-2 py-1 rounded bg-red-600 text-white" onClick={() => deleteUser(e.id)}>DELETE</button>
          <button className="px-2 py-1 rounded bg-green-600 text-white" onClick={() => handlOpen(e)}>EDIT</button>
          <button className="px-2 py-1 rounded bg-gray-600 text-white" onClick={() => navigate(`/getbyidcontextsync/${e.id}`)}>INFO</button>
          <Switch onChange={() => checkUser(e.id)} />
        </div>
      </div>
    ))}
  </div>
</div>
      </div>
    </div>
  )
}

export default ContextSync
