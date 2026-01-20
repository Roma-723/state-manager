import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAtom } from 'jotai'
import { Box, Typography, Button } from '@mui/material'
import { getUserById } from '../../../atom/jotaiAsync'

const GetByIdAsyncJotai = () => {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [fetchUserById] = useAtom(getUserById) 
  const navigate = useNavigate()

  useEffect(() => {
    const loadUser = async () => {
      const data = await fetchUserById(id)
      setUser(data)
    }
    loadUser()
  }, [id, fetchUserById])

  if (!user) return <Typography textAlign="center" mt={5}>User not found</Typography>

  return (
    <Box
      sx={{
        mt: 5,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        p: 3,
        boxShadow: 3,
        borderRadius: 2,
        maxWidth: 400,
        mx: 'auto'
      }}
    >
      <img
        src={user.img}
        alt={user.name}
        style={{ width: 120, height: 120, borderRadius: '50%' }}
      />
      <Typography variant="h5" fontWeight="bold">{user.name}</Typography>
      <Typography variant="body1">{user.email}</Typography>
      <Typography variant="body2" color={user.status ? 'green' : 'red'}>
        {user.status ? 'Active' : 'Inactive'}
      </Typography>
      <Button variant="contained" color="primary" onClick={() => navigate(-1)}>
        Back
      </Button>
    </Box>
  )
}

export default GetByIdAsyncJotai
