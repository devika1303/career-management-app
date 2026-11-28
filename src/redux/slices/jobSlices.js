

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  applications: []
}

const jobSlice = createSlice({
  name: 'jobs',
  initialState,

  reducers: {
    setApplications: (state, action) => {
      state.applications = action.payload
    },

    addApplication: (state, action) => {
      state.applications.push(action.payload)
    },

    updateApplication: (state, action) => {
      const updatedApplication = action.payload

      state.applications = state.applications.map(application =>
        application.id === updatedApplication.id
          ? updatedApplication
          : application
      )
    },

    deleteApplication: (state, action) => {
      state.applications = state.applications.filter(
        application => application.id !== action.payload
      )
    }
  }
})

export const {
  setApplications,
  addApplication,
  updateApplication,
  deleteApplication
} = jobSlice.actions

export default jobSlice.reducer