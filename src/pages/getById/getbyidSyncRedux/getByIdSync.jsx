import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAtom } from 'jotai'
import { data as dataAtom } from './../../../atom/jotaiSync'

const GetByIdSync = () => {
    const { id } = useParams()
    const [data, setData] = useAtom(dataAtom)

    const user = data.find(e => e.id === Number(id))
    return (
        <div>
            <p>{user.name}</p>
        </div>
    )
}

export default GetByIdSync
