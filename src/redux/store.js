import { configureStore } from '@reduxjs/toolkit'
import jobReducer from './slices/jobSlices.js'

export const store = configureStore({
  reducer: {
    jobs: jobReducer
  }
})