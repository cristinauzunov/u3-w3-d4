import { configureStore } from "@reduxjs/toolkit"
import favouritesReducer from "./reducers/favouritesReducer"
import searchReducer from "./reducers/searchReducer"

const store = configureStore({
  reducer: {
    favourites: favouritesReducer,
    search: searchReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export default store