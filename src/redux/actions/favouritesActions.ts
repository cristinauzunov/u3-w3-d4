export const ADD_FAVOURITE = "ADD_FAVOURITE"
export const REMOVE_FAVOURITE = "REMOVE_FAVOURITE"

export const addFavourite = (company: string) => ({
  type: ADD_FAVOURITE,
  payload: company,
})

export const removeFavourite = (company: string) => ({
  type: REMOVE_FAVOURITE,
  payload: company,
})