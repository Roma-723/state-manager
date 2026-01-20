import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Button, Flex } from 'antd';
import { Link } from 'react-router-dom';
import { checkUser, deleteUser, editUser, getUsers } from './../../reducers/asyncSlice';

const ReduxAsync = () => {
  const { data } = useSelector(state => state.async)
  const dispatch = useDispatch()
  const [nameAdd, setNameAdd] = useState("")
  const [search, setSearch] = useState("")
  const [select, setSelect] = useState("All")
  const [ageAdd, setAgeAdd] = useState("")
  const [imgAdd, setImgAdd] = useState("")
  const [nameEdit, setNameEdit] = useState("")
  const [ageEdit, setAgeEdit] = useState("")
  const [imgEdit, setImgEdit] = useState("")
  const [idx, setIdx] = useState(null)
  const [modalEdit, setModalEdit] = useState(false)


  function handlOpenModalEdit(e) {
    setAgeEdit(e.age)
    setNameEdit(e.name)
    setImgEdit(e.img)
    setIdx(e.id)
    setModalEdit(true)
  }


  useEffect(() => {
    dispatch(getUsers())
  }, [dispatch])
  return (
    <div>
      {modalEdit && (
        <div className='w-67 shadow pl-10 h-65'>
          <input type="text" className='border-1 pl-2 rounded-[3px] py-2 border-b-black' value={nameEdit} onChange={(e) => setNameEdit(e.target.value)} placeholder='name' />
          <input type="text" className='border-1 pl-2 rounded-[3px] mt-3 py-2 border-b-black' value={ageEdit} onChange={(e) => setAgeEdit(e.target.value)} placeholder='age' />
          <input type="text" className='border-1 pl-2 rounded-[3px] mt-3 py-2 border-b-black' value={imgEdit} onChange={(e) => setImgEdit(e.target.value)} placeholder='image' />
          <button className='bg-[#2e752e] text-white w-20 rounded-[5px] mt-3 w-48 h-10  outline-none' onClick={() => dispatch(editUser({ idx, nameEdit, ageEdit, imgEdit }, setModalEdit(false)))} >edit</button>
          <button className='bg-[red] text-white w-20 rounded-[5px] mt-3 w-48 h-10  outline-none' >cancel</button>
        </div>
      )}




      <div className='flex justify-center gap-5 mb-5'>
        <input type="text" className='border-1 pl-2 rounded-[3px] py-2 border-b-black' value={search} onChange={(e) => setSearch(e.target.value)} placeholder='search' />
        <select value={select} onChange={(e) => setSelect(e.target.value)}>
          <option value="All">All</option>
          <option value="active">active</option>
          <option value="inactive">inactive</option>
        </select>
        <input type="text" className='border-1 pl-2 rounded-[3px] py-2 border-b-black' value={nameAdd} onChange={(e) => setNameAdd(e.target.value)} placeholder='name' />
        <input type="number" className='border-1 pl-2 rounded-[3px] py-2 border-b-black' value={ageAdd} onChange={(e) => setAgeAdd(e.target.value)} placeholder='age' />
        <input type="text" className='border-1 pl-2 rounded-[3px] py-2 border-b-black' value={imgAdd} onChange={(e) => setImgAdd(e.target.value)} placeholder='image' />
        <button className='bg-[green] text-white w-20 rounded-[5px]  outline-none' onClick={() => dispatch(addUser({ nameAdd, ageAdd, imgAdd }))}>add</button>
      </div>
      <div className='flex  flex-wrap gap-10 ml-30'>
        {data?.filter((e) => e.name.toLowerCase().includes(search.toLowerCase().trim())).filter((e) => { if (select == "All") { return true } else if (select == "active") { return e.status == true } else { return e.status == false } }).map((e) => {
          return (
            <div key={e.id} className='w-90 h-100 shadow border-2 border-[grey] p-2 rounded-[5px]' >
              <img className='w-full rounded-xl h-60' src={e.img} alt="" />
              <h1 className='text-center font-bold text- pt-2'>{e.name}</h1>
              <h1 className='text-center text-[grey] text- pt-2'>{e.age}</h1>
              <div className='flex items-center'>
                <Button onClick={() => dispatch(deleteUser(e.id))} className='mt-4' danger>delete</Button>
                <button className='bg-[green] text-white  px-2  h-7 mt-4  ml-2 m-auto rounded-[2px]' onClick={() => handlOpenModalEdit(e)}>edit</button>
                <button className='bg-[grey] text-white  px-2  h-7 mt-4  ml-2 m-auto rounded-[2px]'>info</button>

                <input className='mr-3 mt-3 w-5 h-5' checked={e.status} onChange={() => dispatch(checkUser(e))} type="checkbox" />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ReduxAsync
