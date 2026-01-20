import { atom, useAtom } from 'jotai'
import React, { useEffect, useState } from 'react'
import { addUser, checkUser, deleteUser, editUser, getUser } from '../../atom/jotaiAsync'
import { userAtom } from './../../atom/jotaiAsync';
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
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}



const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};



const JotaiAsync = () => {
  const [, getUsers] = useAtom(getUser)
  const [, deleteUsers] = useAtom(deleteUser)
  const [, checkUsers] = useAtom(checkUser)
  const [, editUsers] = useAtom(editUser)
  const [, addUsers] = useAtom(addUser)
  const [data] = useAtom(userAtom)
  const [nameEdit, setNameEdit] = useState("")
  const [emailEdit, setEmailEdit] = useState("")
  const [imgEdit, setImgEdit] = useState("")
  const [nameAdd, setNameAdd] = useState("")
  const [emailAdd, setEmailAdd] = useState("")
  const [imgAdd, setImgAdd] = useState("")
  const [idx, setIdx] = useState(null)
  const [open, setOpen] = React.useState(false);
  const [handleOpen, setHandlOpen] = React.useState(false);
  const handleClose = () => setOpen(false);
  const label = { inputProps: { 'aria-label': 'Switch demo' } };
  const [openAdd, setOpenAdd] = useState(false)
  const navigate=useNavigate()






  function handeOpenModal(e) {
    setEmailEdit(e.email)
    setNameEdit(e.name)
    setImgEdit(e.img)
    setIdx(e.id)
    setOpen(true);
  }



  useEffect(() => {
    getUsers()
  }, [])
  return (
    <div>
      <Button
        variant="contained"
        color="success"
        sx={{ mb: 3 }}
        onClick={() => setOpenAdd(true)}
      >
        + Add User
      </Button>
      <Modal open={openAdd} onClose={() => setOpenAdd(false)}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 420,
            bgcolor: 'background.paper',
            borderRadius: 3,
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography variant="h6" textAlign="center" mb={3}>
            Add User
          </Typography>

          <TextField
            fullWidth
            label="Name"
            value={nameAdd}
            onChange={(e) => setNameAdd(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Email"
            value={emailAdd}
            onChange={(e) => setEmailAdd(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Image URL"
            value={imgAdd}
            onChange={(e) => setImgAdd(e.target.value)}
            sx={{ mb: 3 }}
          />

          <Box display="flex" justifyContent="space-between">
            <Button
              variant="outlined"
              color="error"
              onClick={() => setOpenAdd(false)}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              color="success"
              onClick={() => {
                addUsers({ nameAdd, emailAdd, imgAdd })
                setOpenAdd(false)
                setNameAdd("")
                setEmailAdd("")
                setImgAdd("")
              }}
            >
              Add
            </Button>
          </Box>
        </Box>
      </Modal>




      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="edit-user-modal"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 420,
            bgcolor: 'background.paper',
            borderRadius: 3,
            boxShadow: 24,
            p: 4,
          }}
        >
          <h2 style={{ textAlign: 'center', marginBottom: 20, fontWeight: 'bold' }}>
            Edit User
          </h2>

          <TextField
            fullWidth
            label="Name"
            variant="outlined"
            value={nameEdit}
            onChange={(e) => setNameEdit(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Email"
            variant="outlined"
            value={emailEdit}
            onChange={(e) => setEmailEdit(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Image URL"
            variant="outlined"
            value={imgEdit}
            onChange={(e) => setImgEdit(e.target.value)}
            sx={{ mb: 3 }}
          />

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button
              variant="outlined"
              color="error"
              onClick={handleClose}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              color="primary"
              onClick={() => editUsers({ idx, nameEdit, emailEdit, imgEdit }, handleClose(false))}
            >
              Save
            </Button>
          </Box>
        </Box>
      </Modal>


      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Image</StyledTableCell>
              <StyledTableCell >Name</StyledTableCell>
              <StyledTableCell >Email</StyledTableCell>
              <StyledTableCell >Status</StyledTableCell>
              <StyledTableCell >Actions</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((e) => (
              <StyledTableRow key={e.id}>
                <StyledTableCell component="th" scope="row"><img className='w-10 rounded-[50%] h-10' src={e.img} alt="" /></StyledTableCell>
                <StyledTableCell >{e.name}</StyledTableCell>
                <StyledTableCell >{e.email}</StyledTableCell>
                <StyledTableCell >{e.status ? "active" : "inactive"}</StyledTableCell>
                <StyledTableCell className='ml-20'>
                  <Button variant="outlined" color="error" className='ml-4' onClick={() => deleteUsers(e.id)} >DELETE</Button>
                  <Button variant="outlined" size="medium" className='ml-5' onClick={() => handeOpenModal(e)}>EDIT</Button>
                  <button className='bg-black text-white w-14 h-9 rounded-[5px]' onClick={()=> navigate(`/getbyidasyncjotai/${e.id}`)}>INFO</button>
                  <Switch checked={e.status} onChange={() => checkUsers(e)} {...label} defaultChecked />
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  )
}

export default JotaiAsync
