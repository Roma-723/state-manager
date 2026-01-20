import React, { useEffect, useState } from 'react'
import { mobixAsync } from '../../mobix/atom/mobixAsync'
import { observer } from 'mobx-react-lite'
import { EditOutlined, EllipsisOutlined, SettingOutlined } from '@ant-design/icons';
import { Avatar, Card } from 'antd'; 4
const { Meta } = Card;
import { Button, Flex } from 'antd';
import { Switch } from 'antd';
import { Modal } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { Input } from 'antd';
import Link from 'antd/es/typography/Link';
import TextField from '@mui/material/TextField';



const MobixAsync = observer(() => {

  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  const showLoading = () => {
    setOpen(true);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  const [nameAdd, setNameAdd] = useState("")
  const [search, setSearch] = useState("")
  const [select, setSelect] = useState("All")
  const [emailAdd, setEmailAdd] = useState("")
  const [imgAdd, setImgAdd] = useState("")
  const [nameEdit, setNameEdit] = useState("")
  const [emailEdit, setEmailEdit] = useState("")
  const [imgEdit, setImgEdit] = useState("")
  const [idx, setIdx] = useState(null)
  const [modalEdit, setModalEdit] = useState(false)


  function handlOpen(e) {
    setEmailEdit(e.email)
    setNameEdit(e.name)
    setImgEdit(e.img)
    setIdx(e.id)
    setModalEdit(true)
  }






  useEffect(() => {
    mobixAsync.getUser()
  }, [])
  return (
    <div>
      <div className='flex justify-around'>
        <TextField value={search} onChange={(e) => setSearch(e.target.value)} id="outlined-basic" label="Search" variant="outlined" />
        <select className='bg-neutral-500 text-white w-40 outline-none rounded-[5px]' value={select} onChange={(e) => setSelect(e.target.value)}>
          <option value="All">All</option>
          <option value="active">active</option>
          <option value="inactive">inactive</option>
        </select>
        <Button className='h-40' type="primary" onClick={showLoading}>
          Open Modal
        </Button>
      </div>
      <>
        <Modal
          title={<p>AddUser</p>}

          footer={<Button type="primary" onClick={() => mobixAsync.addUser({ nameAdd, emailAdd, imgAdd }, setOpen(false))} >Reload</Button>}
          loading={loading} open={open} onCancel={() => setOpen(false)}>

          <Input size="large" value={nameAdd} onChange={(e) => setNameAdd(e.target.value)} placeholder="Full Name" prefix={<UserOutlined />} />
          <Input size="large" value={emailAdd} onChange={(e) => setEmailAdd(e.target.value)} placeholder="email" prefix={<UserOutlined />} />
          <Input size="large" value={imgAdd} onChange={(e) => setImgAdd(e.target.value)} placeholder="image" prefix={<UserOutlined />} />
        </Modal>
      </>
      {modalEdit && (
        <div className="fixed inset-0  flex items-center justify-center z-50">

          <div className="bg-white w-[400px] rounded-2xl shadow-xl p-6 relative">

            <button
              onClick={() => setModalEdit(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-black text-xl"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-center mb-5">
              Edit User
            </h2>

            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Name"
                value={nameEdit}
                onChange={(e) => setNameEdit(e.target.value)}
                className="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                placeholder="Email"
                value={emailEdit}
                onChange={(e) => setEmailEdit(e.target.value)}
                className="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                placeholder="Image URL"
                value={imgEdit}
                onChange={(e) => setImgEdit(e.target.value)}
                className="border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setModalEdit(false)}
                className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={() => mobixAsync.editUser({ idx, nameEdit, emailEdit, imgEdit }, setModalEdit(false))}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
              >
                Save
              </button>
            </div>

          </div>
        </div>
      )}

      <div className='flex gap-5 flex-wrap justify-center'>
        {
          mobixAsync.data.filter((e) => e.name.toLowerCase().includes(search.toLowerCase().trim())).filter((e) => {
            if (select == "All") {
              return true
            }
            else if (select == "active") {
              return e.status == true
            }
            else {
              return e.status == false

            }
          }).map((e) => {
            return (
              <div key={e.id} className='mt-10'>
                <Card

                  className='h-100 w-70'
                  cover={
                    <img className='w-full h-50'
                      draggable={false}
                      alt="example"
                      src={e.img}
                    />
                  }

                >
                  <Meta
                    avatar={<Avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=8" />}
                    title={e.name}
                    description={e.email}
                  />
                  <div className='flex mt-5 justify-center gap-3'>
                    <Button type="primary" danger onClick={() => mobixAsync.deleteUser(e.id)}>DELETE</Button>
                    <Button type="primary" onClick={() => handlOpen(e)} ghost>EDIT</Button>
                  </div>
                  <div className='flex mt-5 justify-center gap-3 items-center'>
                    <Link to={`/getbyIdasyncmobix/${e.id}`}>
                      <Button className='text-[grey]' color="default" variant="outlined">INFO</Button>
                    </Link>
                    <Switch defaultChecked checked={e.status} onChange={() => mobixAsync.checkUser(e)} />
                  </div>
                </Card>
              </div>
            )
          })
        }
      </div>
    </div>
  )
})

export default MobixAsync
