import { Container, Nav, Navbar } from "react-bootstrap"
import { Link } from "react-router-dom"

const Header = () => {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">Job Search</Navbar.Brand>
        <Nav>
          <Nav.Link as={Link} to="/favourites">⭐ Preferiti</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default Header