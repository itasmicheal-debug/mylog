import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card, Alert, Row, Col } from 'react-bootstrap';

export default function Signup() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (password !== passwordConfirm) {
      return setError('Passwords do not match');
    }

    if (password.length < 6) {
      return setError('Password must be at least 6 characters long');
    }

    if (!phone || phone.length < 10) {
      return setError('Please enter a valid phone number');
    }

    if (!dateOfBirth) {
      return setError('Please enter your date of birth');
    }

    try {
      setError('');
      setLoading(true);
      await signup(email, password);
      
      // Store additional user details in localStorage (in a real app, you'd save to Firestore)
      const userDetails = {
        firstName,
        lastName,
        email,
        phone,
        dateOfBirth,
        fullName: `${firstName} ${lastName}`,
        createdAt: new Date().toISOString()
      };
      
      localStorage.setItem('userDetails', JSON.stringify(userDetails));
      
      navigate('/home');
    } catch (error) {
      setError('Failed to create an account: ' + error.message);
    }

    setLoading(false);
  }

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh' }}>
      <div className="w-100" style={{ maxWidth: '600px' }}>
        <Card>
          <Card.Body>
            <div className="text-center mb-4">
              <h2 className="fw-bold">Create Your Account</h2>
              <p className="text-muted">Join us today! Please fill in your details</p>
            </div>
            
            {error && <Alert variant="danger">{error}</Alert>}
            
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>
                  <Form.Group id="firstName" className="mb-3">
                    <Form.Label>First Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter your first name"
                      value={firstName} 
                      onChange={(e) => setFirstName(e.target.value)} 
                      required 
                      minLength={2}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group id="lastName" className="mb-3">
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      placeholder="Enter your last name"
                      value={lastName} 
                      onChange={(e) => setLastName(e.target.value)} 
                      required 
                      minLength={2}
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              <Form.Group id="email" className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control 
                  type="email" 
                  placeholder="Enter your email address"
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </Form.Group>
              
              <Form.Group id="phone" className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control 
                  type="tel" 
                  placeholder="Enter your phone number"
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                  required 
                  pattern="[0-9]{10,}"
                />
                <Form.Text className="text-muted">
                  Please enter a valid phone number
                </Form.Text>
              </Form.Group>
              
              <Form.Group id="dateOfBirth" className="mb-3">
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control 
                  type="date" 
                  value={dateOfBirth} 
                  onChange={(e) => setDateOfBirth(e.target.value)} 
                  required 
                />
                <Form.Text className="text-muted">
                  We need this for account verification purposes
                </Form.Text>
              </Form.Group>
              
              <Row>
                <Col md={6}>
                  <Form.Group id="password" className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control 
                      type="password" 
                      placeholder="Create a strong password"
                      value={password} 
                      onChange={(e) => setPassword(e.target.value)} 
                      required 
                      minLength={6}
                    />
                    <Form.Text className="text-muted">
                      Minimum 6 characters
                    </Form.Text>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group id="password-confirm" className="mb-3">
                    <Form.Label>Confirm Password</Form.Label>
                    <Form.Control 
                      type="password" 
                      placeholder="Confirm your password"
                      value={passwordConfirm} 
                      onChange={(e) => setPasswordConfirm(e.target.value)} 
                      required 
                      minLength={6}
                    />
                  </Form.Group>
                </Col>
              </Row>
              
              <div className="d-grid">
                <Button disabled={loading} className="btn-primary btn-lg" type="submit">
                  {loading ? 'Creating Account...' : 'Create Account'}
                </Button>
              </div>
            </Form>
            
            <div className="text-center mt-3">
              <small className="text-muted">By signing up, you agree to our</small>{' '}
              <Link to="#" className="text-decoration-none">Terms of Service</Link>{' '}
              <small className="text-muted">and</small>{' '}
              <Link to="#" className="text-decoration-none">Privacy Policy</Link>
            </div>
            
            <hr className="my-4" />
            
            <div className="text-center">
              Already have an account? <Link to="/login" className="fw-bold">Log In</Link>
            </div>
          </Card.Body>
        </Card>
      </div>
    </Container>
  );
}
