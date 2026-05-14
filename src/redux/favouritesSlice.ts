import { createSlice } from "@reduxjs/toolkit"

const favouritesSlice = createSlice({
  name: "favourites",
  initialState: {
    companies: [] as string[],
  },
  reducers: {
    addFavourite: (state, action) => {
      state.companies.push(action.payload)
    },
    removeFavourite: (state, action) => {
      state.companies = state.companies.filter((c) => c !== action.payload)
    },
  },
})

export const { addFavourite, removeFavourite } = favouritesSlice.actions
export default favouritesSlice.reducer