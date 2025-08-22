import React, { useState } from 'react';
import { Button, Container, Form, Row, Col } from 'react-bootstrap';
import { toast, ToastContainer } from 'react-toastify';
import { registerApi } from '../services/allApi';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [userDetails, setUserDetails] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async () => {
    const { username, email, password } = userDetails;

    if (!username || !email || !password) {
      toast.warning('Please fill in all fields');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      toast.warning('Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      toast.warning("Password must be at least 6 characters");
      return;
    }

    const result = await registerApi(userDetails);

    if (result.status === 200 || result.status === 201) {
      toast.success('Registered Successfully!');
      setTimeout(() => navigate('/login'), 1500);
    } else if (result.status === 409) {
      toast.warning(result.response.data);
    } else {
      toast.error('Registration failed. Try again.');
    }
  };

  return (
    <>
      <Container fluid
        className="d-flex justify-content-center align-items-center"
        style={{ backgroundColor: '#f5f0f8', minHeight: '100vh', padding: '20px' }}
      >
        <Row className="w-100">
          <Col md={6} lg={4} className="mx-auto">
            <div className="p-4 shadow rounded bg-white" style={{ border: '1px solid #e6d6f0' }}>
              <h2 className="text-center mb-4" style={{ color: '#9b59b6' }}>
                User Registration
              </h2>

              <Form>
                <Form.Group className="mb-2">
                  <Form.Label>Username</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter username"
                    value={userDetails.username}
                    onChange={(e) =>
                      setUserDetails({ ...userDetails, username: e.target.value })
                    }
                  />
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={userDetails.email}
                    onChange={(e) =>
                      setUserDetails({ ...userDetails, email: e.target.value })
                    }
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={userDetails.password}
                    onChange={(e) =>
                      setUserDetails({ ...userDetails, password: e.target.value })
                    }
                  />
                  <Form.Check
                    type="checkbox"
                    label="Show Password"
                    className="mt-2"
                    onChange={() => setShowPassword(!showPassword)}
                  />
                </Form.Group>

                <Button className="lavender-btn w-100 fw-bold" onClick={handleRegister}>
                  Register
                </Button>
              </Form>

              <div className="text-center mt-3">
                <p className="mb-0">
                  Already registered?{' '}
                  <Link to="/login" style={{ color: '#9b59b6' }}>
                    Login here
                  </Link>
                </p>
              </div>
            </div>
          </Col>
        </Row>

        <ToastContainer position="top-center" autoClose={2000} theme="colored" />
      </Container>
    </>
  );
}

export default Register;
