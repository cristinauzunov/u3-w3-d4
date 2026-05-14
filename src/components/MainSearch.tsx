import { useState } from "react"
import { Container, Row, Col, Form, Button, Spinner } from "react-bootstrap"
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { fetchJobs } from "../redux/actions/searchActions"
import { addFavourite, removeFavourite } from "../redux/favouritesSlice"
import type { RootState, AppDispatch } from "../redux/store"

interface Job {
  _id: string
  title: string
  company_name: string
}

const MainSearch = () => {
  const [search, setSearch] = useState("")

  const dispatch = useDispatch<AppDispatch>()
const results = useSelector((state: RootState) => state.search.results) as Job[]
  const loading = useSelector((state: RootState) => state.search.loading)
  const error = useSelector((state: RootState) => state.search.error)
  const favourites = useSelector((state: RootState) => state.favourites.companies)

  const handleSearch = () => {
    dispatch(fetchJobs(search))
  }

  return (
    <Container>
      <Row>
        <Col className="my-3">
          <h1 className="display-4">Cerca un lavoro</h1>
          <Form.Control
            type="text"
            placeholder="es. developer"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-2"
          />
          <Button onClick={handleSearch}>Cerca</Button>
        </Col>
      </Row>

      {loading && (
        <Row>
          <Col className="text-center">
            <Spinner animation="border" />
          </Col>
        </Row>
      )}

      {error && (
        <Row>
          <Col>
            <p className="text-danger">{error}</p>
          </Col>
        </Row>
      )}

      <Row>
        {results.map((job: Job) => {
          const isFav = favourites.includes(job.company_name)
          return (
            <Col key={job._id} xs={12} className="mb-2">
              <Link to={`/${job.company_name}`}>{job.company_name}</Link>
              <span> — {job.title}</span>
              <Button
                size="sm"
                variant={isFav ? "warning" : "outline-warning"}
                className="ms-2"
                onClick={() =>
                  isFav
                    ? dispatch(removeFavourite(job.company_name))
                    : dispatch(addFavourite(job.company_name))
                }
              >
                {isFav ? "★ Rimuovi" : "☆ Preferiti"}
              </Button>
            </Col>
          )
        })}
      </Row>
    </Container>
  )
}

export default MainSearch