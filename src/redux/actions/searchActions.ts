export const SET_RESULTS = "SET_RESULTS"
export const SET_LOADING = "SET_LOADING"
export const SET_ERROR = "SET_ERROR"

export const setLoading = (loading: boolean) => ({
  type: SET_LOADING,
  payload: loading,
})

export const setError = (error: string) => ({
  type: SET_ERROR,
  payload: error,
})

export const setResults = (results: object[]) => ({
  type: SET_RESULTS,
  payload: results,
})

export const fetchJobs = (search: string) => {
  return async (dispatch: (action: object) => void) => {
    dispatch(setLoading(true))
    try {
      const response = await fetch(
        `https://strive-benchmark.herokuapp.com/api/jobs?search=${search}&limit=10`
      )
      if (response.ok) {
        const { data } = await response.json()
        dispatch(setResults(data))
      } else {
        dispatch(setError("Errore nel caricamento"))
      }
    } catch {
      dispatch(setError("Errore nel caricamento"))
    } finally {
      dispatch(setLoading(false))
    }
  }
}