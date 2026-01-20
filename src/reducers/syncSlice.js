import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [
    { id: 1, name: "Usufjon", status: false }
  ],
}

export const SyncSlice = createSlice({
  name: 'sync',
  initialState,
  reducers: {

    deleteUser(state, action) {
      state.data = state.data.filter(e => e.id !== action.payload)
    },

    addUser(state, action) {
      state.data.push({
        id: Date.now(),
        name: action.payload,
        status: false
      })
    },

    checkUser(state, action) {
      state.data = state.data.map(e =>
        e.id === action.payload
          ? { ...e, status: !e.status }
          : e
      )
    },

    editUser(state, action) {
      const { id, name } = action.payload
      state.data = state.data.map(e =>
        e.id === id
          ? { ...e, name }
          : e
      )
    }

  }
})

export const { deleteUser, addUser, checkUser, editUser } = SyncSlice.actions
export default SyncSlice.reducer
