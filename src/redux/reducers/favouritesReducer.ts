
import { ADD_FAVOURITE, REMOVE_FAVOURITE } from "../actions/favouritesActions"
interface FavouritesState {
  companies: string[]
}

const initialState: FavouritesState = {
  companies: [],
}

const favouritesReducer = (state = initialState, action: { type: string; payload?: string }) => {
  switch (action.type) {
    case ADD_FAVOURITE:
      return { ...state, companies: [...state.companies, action.payload as string] }
    case REMOVE_FAVOURITE:
      return { ...state, companies: state.companies.filter((c) => c !== action.payload) }
    default:
      return state
  }
}

export default favouritesReducer