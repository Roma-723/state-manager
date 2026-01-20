import React, { useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { TodoContext } from "../../../Context/contextSync1"
import { UserOutlined } from '@ant-design/icons'

const GetByIdContextSync = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data } = useContext(TodoContext)

  const user = data.find(e => e.id === Number(id))


  return (
    <div className="flex justify-center mt-10">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-80 md:w-96 flex flex-col items-center gap-4">
        <div className="flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full">
          <UserOutlined style={{ fontSize: '2rem', color: '#1E3A8A' }} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
        <p className="text-lg text-gray-600">Age: {user.age}</p>
        <p className={`text-lg font-semibold ${user.status ? 'text-green-600' : 'text-red-500'}`}>
          Status: {user.status ? "Active" : "Inactive"}
        </p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          Back
        </button>
      </div>
    </div>
  )
}

export default GetByIdContextSync
