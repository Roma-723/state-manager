import { useAtom } from 'jotai'
import React, { useState } from 'react'
import { addUser, checkUser, data, deleteUser, editUser } from '../../atom/jotaiSync'
import { Button, ConfigProvider, Flex } from 'antd';
import { Switch } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import {  Input } from 'antd';
import { useNavigate } from 'react-router-dom';
const JotaiSync = () => {

  const [datas] = useAtom(data)
  const [, deleteUsers] = useAtom(deleteUser)
  const [, checUsers] = useAtom(checkUser)
  const [, editUsers] = useAtom(editUser)
  const [, addUsers] = useAtom(addUser)
  const [nameEdit, setNameEdit] = useState("")
  const [emailEdit, setEmailEdit] = useState("")
  const [nameAdd, setNameAdd] = useState("")
  const [emailAdd, setEmailAdd] = useState("")
  const [modalEdit, setModalEdit] = useState(false)
  const [idx, setIdx] = useState(null)
  const navigate=useNavigate()

  function handlOpen(e) {
    setEmailEdit(e.email)
    setNameEdit(e.name)
    setIdx(e.id)
    setModalEdit(true)
  }




  return (
    <div>
      <div>
        <Input value={nameAdd} onChange={(e)=> setNameAdd(e.target.value)} size="large" placeholder="name" prefix={<UserOutlined />} />
        <Input size="large" value={emailAdd} onChange={(e)=> setEmailAdd(e.target.value)} placeholder="email" prefix={<UserOutlined />} />
        <button className='w-373 rounded-[5px] text-white mt-3 mb-10 h-7 bg-blue-800' onClick={()=> addUsers({nameAdd,emailAdd})} >add</button>
      </div>
      {modalEdit && (
        <div className='bg-white shadow w-70 h-50 rounded-2xl ml-150'>
          <p className='text-2xl text-center mt-5 font-bold'>User</p>
          <input className='border-2 pl-3 h-10 rounded-[5px] w-60 ml-5 mt-2 border-b-gray-700' type="text" value={nameEdit} onChange={(e) => setNameEdit(e.target.value)} />
          <input className='border-2 pl-3 h-10 rounded-[5px] w-60 ml-5 mt-2 border-b-gray-700' type="text" value={emailEdit} onChange={(e) => setEmailEdit(e.target.value)} />
            <button className='bg-red-600 text-white h-8 w-16 rounded-[5px] ml-5 mt-5' onClick={()=> setModalEdit(false)}>cancel</button>
            <button className='bg-green-600 text-white h-8 w-16 rounded-[5px] ml-27' onClick={()=> editUsers({idx,nameEdit,emailEdit},setModalEdit(false))}>edit</button>
        </div>
      )}
      <div className='flex flex-wrap justify-center gap-10'>
        {
          datas.map((e) => {
            return (
              <div key={e.id} className='shadow  w-100 h-50 rounded-[5px]'>
                <p className='text-2xl font-bold mt-5 text-center'>{e.name}</p>
                <p className='text-gray-700 text-center text-xl'>Email: {e.email}</p>
                <div>
                  <div className='flex ml-5 mt-10 justify-center gap-3  items-center'>
                    <Button type="primary" danger onClick={() => deleteUsers(e.id)}>DELETE</Button>
                    <Button onClick={()=> handlOpen(e)} type="primary">EDIT</Button>
                    <button className='bg-black text-white h-8 w-15 rounded-[5px]' onClick={()=> navigate(`/getbyidsyncjotai/${e.id}`)}>INFO</button>
                    <Switch checked={e.status} onChange={() => checUsers(e.id)} defaultChecked />
                  </div>
                </div>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default JotaiSync
