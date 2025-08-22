import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();

    return (
        <>
            <Container className="text-center my-5">
                <img
                    src="https://i.pinimg.com/736x/ac/54/a1/ac54a128942c750799c2c1fe144d2467.jpg"
                    alt="Todo Banner"
                    className="img-fluid mb-4"
                    style={{
                        borderRadius: '12px',
                        maxHeight: '350px',
                        maxWidth: '100%',
                        objectFit: 'contain',
                    }}
                />
                <h2 className="mb-3" style={{ color: '#9b59b6' }}>Organize Your Tasks Efficiently</h2>
                <p className="text-muted mb-4">
                    Keep track of your daily tasks, mark them as completed, and never miss a thing.
                </p>

                {/* Buttons */}
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
                    <Button
                        className="lavender-btn me-3"
                        size="lg"
                        onClick={() => navigate('/login')}
                    >
                        Login
                    </Button>
                    <Button
                        className="lavender-outline-btn"
                        size="lg"
                        onClick={() => navigate('/register')}
                    >
                        Register
                    </Button>
                </div>
            </Container>


        </>
    );
}

export default Home;
