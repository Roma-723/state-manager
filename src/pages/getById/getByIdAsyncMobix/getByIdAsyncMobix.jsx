import { observer } from "mobx-react-lite"
import React, { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import MobixAsync from './../../mobix/mobixAsync';

const GetByIdAsyncMobix = observer(() => {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      const res = await MobixAsync.getById(id)
      setUser(res)
      setLoading(false)
    }
    fetchUser()
  }, [id])

  if (loading) return <h2 className="text-center mt-10">Loading...</h2>
  if (!user) return <h2 className="text-center mt-10">User not found</h2>

  return (
    <div className="flex justify-center mt-10">
      <div className="border p-5 w-[300px] rounded-xl shadow">
        <img
          src={user.img}
          alt={user.name}
          className="w-full h-[200px] object-cover rounded"
        />
        <h2 className="text-xl font-bold mt-3">{user.name}</h2>
        <p className="text-gray-600">{user.email}</p>
        <p className="mt-2">
          Status: {user.status ? "✅ Active" : "❌ Passive"}
        </p>
      </div>
    </div>
  )
})

export default GetByIdAsyncMobix
