import { Container, Row, Col, Button } from "react-bootstrap"
import { Link } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { removeFavourite } from "../redux/favouritesSlice"
import type { RootState, AppDispatch } from "../redux/store"

const Favourites = () => {
  const dispatch = useDispatch<AppDispatch>()
  const companies = useSelector((state: RootState) => state.favourites.companies)

  return (
    <Container>
      <Row>
        <Col className="my-3">
          <h1 className="display-4">Aziende preferite</h1>
          {companies.length === 0 ? (
            <p>Nessuna azienda nei preferiti.</p>
          ) : (
            companies.map((company) => (
              <div key={company} className="mb-2">
                <Link to={`/${company}`}>{company}</Link>
                <Button
                  size="sm"
                  variant="danger"
                  className="ms-2"
                  onClick={() => dispatch(removeFavourite(company))}
                >
                  ✕ Rimuovi
                </Button>
              </div>
            ))
          )}
        </Col>
      </Row>
    </Container>
  )
}

export default Favourites