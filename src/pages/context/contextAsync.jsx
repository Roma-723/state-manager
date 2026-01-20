import React, { useContext, useState } from 'react'
import { TodoContext1 } from '../../Context/contextAsync1'
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Switch from '@mui/material/Switch';
import { TextField } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.mode === 'dark' ? '#333' : '#000',
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.mode === 'dark' ? '#444' : theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 420,
  bgcolor: 'background.paper',
  borderRadius: 3,
  boxShadow: 24,
  p: 4,
};

const ContextAsync = () => {
  const { data, addUser, deleteUser, editUser, checkUser } = useContext(TodoContext1)
  const [openAdd, setOpenAdd] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)
  const [currentId, setCurrentId] = useState(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [img, setImg] = useState("")
  const navigate = useNavigate()

  const openEditModal = (user) => {
    setName(user.name)
    setEmail(user.email)
    setImg(user.img)
    setCurrentId(user.id)
    setOpenEdit(true)
  }

  return (
    <div className="">
      <Box display="flex" justifyContent="space-between" mb={3}>
        <Typography variant="h5" color="text.primary">Users Table</Typography>
        <Button variant="contained" color="success" onClick={() => setOpenAdd(true)}>+ Add User</Button>
      </Box>

      {/* Add Modal */}
      <Modal open={openAdd} onClose={() => setOpenAdd(false)}>
        <Box sx={modalStyle}>
          <Typography variant="h6" textAlign="center" mb={3}>Add User</Typography>
          <TextField fullWidth label="Name" value={name} onChange={(e)=>setName(e.target.value)} sx={{mb:2}}/>
          <TextField fullWidth label="Email" value={email} onChange={(e)=>setEmail(e.target.value)} sx={{mb:2}}/>
          <TextField fullWidth label="Image URL" value={img} onChange={(e)=>setImg(e.target.value)} sx={{mb:3}}/>
          <Box display="flex" justifyContent="space-between">
            <Button variant="outlined" color="error" onClick={() => setOpenAdd(false)}>Cancel</Button>
            <Button variant="contained" color="success" onClick={() => { addUser({ name, email, img }); setName(''); setEmail(''); setImg(''); setOpenAdd(false); }}>Add</Button>
          </Box>
        </Box>
      </Modal>

      {/* Edit Modal */}
      <Modal open={openEdit} onClose={()=>setOpenEdit(false)}>
        <Box sx={modalStyle}>
          <Typography variant="h6" textAlign="center" mb={3}>Edit User</Typography>
          <TextField fullWidth label="Name" value={name} onChange={(e)=>setName(e.target.value)} sx={{mb:2}}/>
          <TextField fullWidth label="Email" value={email} onChange={(e)=>setEmail(e.target.value)} sx={{mb:2}}/>
          <TextField fullWidth label="Image URL" value={img} onChange={(e)=>setImg(e.target.value)} sx={{mb:3}}/>
          <Box display="flex" justifyContent="space-between">
            <Button variant="outlined" color="error" onClick={()=>setOpenEdit(false)}>Cancel</Button>
            <Button variant="contained" color="primary" onClick={()=>{ editUser({id: currentId, name, email, img}); setOpenEdit(false)}}>Save</Button>
          </Box>
        </Box>
      </Modal>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }}>
          <TableHead>
            <TableRow>
              <StyledTableCell>Image</StyledTableCell>
              <StyledTableCell>Name</StyledTableCell>
              <StyledTableCell>Email</StyledTableCell>
              <StyledTableCell>Status</StyledTableCell>
              <StyledTableCell>Actions</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map(user => (
              <StyledTableRow key={user.id}>
                <StyledTableCell><img src={user.img} alt="" className="w-10 h-10 rounded-full"/></StyledTableCell>
                <StyledTableCell>{user.name}</StyledTableCell>
                <StyledTableCell>{user.email}</StyledTableCell>
                <StyledTableCell className={`${user.status ? 'text-green-500' : 'text-red-500'}`}>{user.status ? "Active" : "Inactive"}</StyledTableCell>
                <StyledTableCell>
                  <Button variant="outlined" color="error" sx={{mr:1}} onClick={()=>deleteUser(user.id)}>Delete</Button>
                  <Button variant="outlined" sx={{mr:1}} onClick={()=>openEditModal(user)}>Edit</Button>
                  <Button variant="contained" color="secondary" sx={{mr:1}} onClick={()=>navigate(`/getbyidasyncjotai/${user.id}`)}>Info</Button>
                  <Switch checked={user.status} onChange={()=>checkUser(user.id)} />
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default ContextAsync
