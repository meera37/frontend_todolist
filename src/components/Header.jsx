import React from "react";
import { Navbar, Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { faListCheck } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

function Header() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem('token');

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    navigate('/');
  };

  return (
    <Navbar bg="light" className="shadow-sm mb-4" style={{ borderBottom: '2px solid #9b59b6' }}>
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <FontAwesomeIcon icon={faListCheck} className="me-2" style={{ color: "#9b59b6" }} />
          <span style={{ color: '#9b59b6', fontWeight: 'bold' }}>MyTodoList</span>
        </Navbar.Brand>

        <div>
          {token ? (
            <Button
              className="lavender-outline-btn"
              size="sm"
              onClick={handleLogout}
            >
              Logout
            </Button>
          ) : (
            <>
              <Link to="/login">
                <Button className="lavender-btn me-2" size="sm">Login</Button>
              </Link>
              <Link to="/register">
                <Button className="lavender-outline-btn" size="sm">Register</Button>
              </Link>
            </>
          )}
        </div>
      </Container>
    </Navbar>
  );
}

export default Header;
