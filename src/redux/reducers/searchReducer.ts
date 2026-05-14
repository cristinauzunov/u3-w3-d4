import { SET_RESULTS, SET_LOADING, SET_ERROR } from "../actions/searchActions"

interface SearchState {
  results: object[]
  loading: boolean
  error: string
}

const initialState: SearchState = {
  results: [],
  loading: false,
  error: "",
}

const searchReducer = (state = initialState, action: { type: string; payload?: string | boolean | object[] }): SearchState => {
  switch (action.type) {
    case SET_RESULTS:
      return { ...state, results: action.payload as object[] }
    case SET_LOADING:
      return { ...state, loading: action.payload as boolean }
    case SET_ERROR:
      return { ...state, error: action.payload as string }
    default:
      return state
  }
}

export default searchReducer