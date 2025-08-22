import React, { useState } from 'react';
import { Button, Container, Form, Row, Col } from 'react-bootstrap';
import { toast, ToastContainer } from 'react-toastify';
import { loginApi } from '../services/allApi';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [userDetails, setUserDetails] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    const { email, password } = userDetails;

    if (!email || !password) {
      toast.warning('Please fill in all fields.');
      return;
    }

    const result = await loginApi(userDetails);

    if (result.status === 200) {
      toast.success('Login Successful!');
      sessionStorage.setItem('user', JSON.stringify(result.data.user));
      sessionStorage.setItem('token', result.data.token);
      setTimeout(() => navigate('/todolist'), 1500);
    } else if (result.status === 401 || result.status === 404) {
      toast.error(result.response.data);
    } else {
      toast.error('Login failed. Try again.');
    }
  };

  return (
    <>
      <Container fluid className="d-flex vh-100 justify-content-center align-items-center" style={{ backgroundColor: '#f5f0f8' }}>
        <Row className="w-100">
          <Col md={6} lg={4} className="mx-auto">
            <div className="p-4 shadow rounded bg-white" style={{ border: '1px solid #e6d6f0' }}>
              <h2 className="text-center mb-4" style={{ color: '#9b59b6' }}>User Login</h2>

              <Form>
                <Form.Group className="mb-3">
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

                <Button className="lavender-btn w-100 fw-bold" onClick={handleLogin}>
                  Login
                </Button>
              </Form>

              <div className="text-center mt-3">
                <p className="mb-0">
                  New user?{' '}
                  <Link to="/register" style={{ color: '#9b59b6' }}>
                    Register here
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

export default Login;
