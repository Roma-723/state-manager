import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { observer } from 'mobx-react-lite'
import { mobixSync } from '../../../mobix/atom/mobixSync'

const GetByIdSyncMobix = observer(() => {
  const { id } = useParams()
  const navigate = useNavigate()
  const user=mobixSync.data.find((e)=> e.id==id)

  
  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="w-96 bg-white rounded-xl shadow-lg p-6">

        <p className="text-2xl font-bold text-center mb-6">
          User Info
        </p>

        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-black text-white flex items-center justify-center text-3xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
        </div>

        <div className="space-y-3 text-center">
          <p className="text-xl font-semibold">
            {user.name}
          </p>
          <p className="text-neutral-500">
            {user.email}
          </p>
        </div>

        <div className="flex justify-center mt-4">
          <span
            className={`px-4 py-1 rounded-full text-sm font-medium
              ${user.status
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"}
            `}
          >
            {user.status ? "Active" : "Inactive"}
          </span>
        </div>

        <button
          className="mt-6 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
          onClick={() => navigate(-1)}
        >
           Back
        </button>

      </div>
    </div>
  )
})

export default GetByIdSyncMobix
