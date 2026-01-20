import React, { useEffect, useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Button,
  Modal, Box, TextField, Switch, Typography
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useZustandAsync } from './../../zustand/zustandAsync';

const ZustandAsync = () => {
  const {
    data,
    getUsers,
    addUser,
    deleteUser,
    checkUser,
    editUser,
  } = useZustandAsync();

  const navigate = useNavigate();

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);

  const [form, setForm] = useState({
    id: null,
    name: "",
    email: "",
    img: "",
  });

  useEffect(() => {
    getUsers();
  }, []);

  const handleAdd = () => {
    addUser(form);
    setForm({ name: "", email: "", img: "" });
    setOpenAdd(false);
  };

  const handleEdit = () => {
    editUser(form);
    setOpenEdit(false);
  };

  return (
    <div>
      <Button variant="contained" color="success" onClick={() => setOpenAdd(true)}>
        + Add User
      </Button>

      {/* ADD MODAL */}
      <Modal open={openAdd} onClose={() => setOpenAdd(false)}>
        <Box sx={{ p: 4, width: 400, bgcolor: "white", mx: "auto", mt: "10%" }}>
          <Typography variant="h6">Add User</Typography>
          <TextField fullWidth label="Name" sx={{ mt: 2 }}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <TextField fullWidth label="Email" sx={{ mt: 2 }}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <TextField fullWidth label="Image" sx={{ mt: 2 }}
            onChange={(e) => setForm({ ...form, img: e.target.value })} />
          <Button fullWidth sx={{ mt: 3 }} variant="contained" onClick={handleAdd}>
            Add
          </Button>
        </Box>
      </Modal>

      {/* EDIT MODAL */}
      <Modal open={openEdit} onClose={() => setOpenEdit(false)}>
        <Box sx={{ p: 4, width: 400, bgcolor: "white", mx: "auto", mt: "10%" }}>
          <Typography variant="h6">Edit User</Typography>
          <TextField fullWidth label="Name" sx={{ mt: 2 }}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <TextField fullWidth label="Email" sx={{ mt: 2 }}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <TextField fullWidth label="Image" sx={{ mt: 2 }}
            value={form.img}
            onChange={(e) => setForm({ ...form, img: e.target.value })} />
          <Button fullWidth sx={{ mt: 3 }} variant="contained" onClick={handleEdit}>
            Save
          </Button>
        </Box>
      </Modal>

      {/* TABLE */}
      <TableContainer component={Paper} sx={{ mt: 4 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Img</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {data.map((e) => (
              <TableRow key={e.id}>
                <TableCell>
                  <img src={e.img} className="w-10 h-10 rounded-full" />
                </TableCell>
                <TableCell>{e.name}</TableCell>
                <TableCell>{e.email}</TableCell>
                <TableCell>{e.status ? "active" : "inactive"}</TableCell>
                <TableCell>
                  <Button color="error" onClick={() => deleteUser(e.id)}>Delete</Button>
                  <Button onClick={() => { setForm(e); setOpenEdit(true); }}>Edit</Button>
                  <Button onClick={() => navigate(`/getbyidasyncjotai/${e.id}`)}>Info</Button>
                  <Switch checked={e.status} onChange={() => checkUser(e)} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default ZustandAsync;
