import { configureStore } from '@reduxjs/toolkit'
import  AsyncSlice  from '../reducers/asyncSlice'
import  SyncSlice  from './../reducers/syncSlice';

export const store = configureStore({
  reducer: {
    "async": AsyncSlice,
    "sync": SyncSlice,
  },
})