import { useAtom } from 'jotai'
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { data } from '../../../atom/jotaiSync'

const GetByIdSyncJotai = () => {
    const { id } = useParams()
    const [datas] = useAtom(data)
    const navigate = useNavigate()

    const user = datas.find(e => e.id == id)

    if (!user) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="bg-white shadow-xl rounded-2xl p-8 w-96 text-center">
                    <p className="text-xl font-semibold text-red-600">User ёфт нашуд</p>
                    <button
                        onClick={() => navigate(-1)}
                        className="mt-6 bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition"
                    >
                        Back
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="bg-white shadow-2xl rounded-2xl p-10 w-96">
                <h2 className="text-3xl font-bold text-center mb-6">User Info</h2>

                <div className="space-y-4">
                    <p className="text-lg">
                        <span className="font-semibold">Name:</span> {user.name}
                    </p>
                    <p className="text-lg">
                        <span className="font-semibold">Email:</span> {user.email}
                    </p>
                </div>

                <button
                    onClick={() => navigate(-1)}
                    className="mt-8 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition duration-200"
                >
                    ⬅ Back
                </button>
            </div>
        </div>
    )
}

export default GetByIdSyncJotai
