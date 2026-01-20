import { createAsyncThunk } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    data: []
}


const API = "https://695e01c42556fd22f677041a.mockapi.io/Application"


    
export const getUsers = createAsyncThunk(
    'AsynxSlice/getUsers',
    async () => {
        try {
            const res = await fetch(API);
            const data = await res.json();
            return data;

        } catch (error) {
            console.error(error);

        }
    }
);
export const addUser = createAsyncThunk(
    'AsynxSlice/addUser',
    async ({ nameAdd, ageAdd, imgAdd }) => {
        try {
            const res = await fetch(API, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: nameAdd,
                    age: ageAdd,
                    img: imgAdd,
                    status: false
                })
            });
            getUsers()
        } catch (error) {
            console.error(error);

        }
    }
);

export const editUser = createAsyncThunk(
    'AsynxSlice/addUser',
    async ({ nameEdit, idx, ageEdit, imgEdit }) => {
        try {
            const res = await fetch(`${API}/${idx}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: nameEdit,
                    age: ageEdit,
                    img: imgEdit,
                })
            });
        } catch (error) {
            console.error(error);

        }
    }
);
export const checkUser = createAsyncThunk(
    'AsynxSlice/checkUser',
    async (e) => {
        try {
            const res = await fetch(`${API}/${e.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...e, status: !e.status })
            });
        } catch (error) {
            console.error(error);

        }
    }
);
export const deleteUser = createAsyncThunk(
    'AsynxSlice/deleteUser',
    async (id) => {
        try {
            const res = await fetch(`${API}/${id}`, {
                method: "DELETE"
            });
        } catch (error) {
            console.error(error);

        }

    }
);
export const getById = createAsyncThunk(
    'AsynxSlice/getById',
    async (id) => {
        try {
            const res = await fetch(`${API}/${id}`)
            const data = await res.json();
            return data
        } catch (error) {
            console.error(error);

        }

    }
);




export const AsyncSlice = createSlice({
    name: 'async',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getUsers.fulfilled, (state, action) => {
                state.data = action.payload
            })
    }


})

export default AsyncSlice.reducer