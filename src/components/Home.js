import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Container, Row, Col, Card, Button, Navbar, Nav } from 'react-bootstrap';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

export default function Home() {
  const { currentUser } = useAuth();

  async function handleLogout() {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  }

  return (
    <div>
      {/* Navigation Bar */}
      <Navbar bg="primary" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home">MyApp</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#dashboard">Dashboard</Nav.Link>
              <Nav.Link href="#profile">Profile</Nav.Link>
            </Nav>
            <Nav>
              <Navbar.Text>
                Signed in as: <strong>{currentUser?.email}</strong>
              </Navbar.Text>
              <Button 
                variant="outline-light" 
                size="sm" 
                className="ms-2"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Main Content */}
      <Container className="mt-4">
        <Row>
          <Col md={8} className="mx-auto">
            <Card>
              <Card.Body className="text-center">
                <Card.Title className="mb-4">
                  <h1>Welcome to Your Dashboard!</h1>
                </Card.Title>
                <Card.Text className="lead mb-4">
                  You have successfully logged in. This is your personalized home page.
                </Card.Text>
                
                <div className="row">
                  <div className="col-md-4 mb-3">
                    <Card>
                      <Card.Body>
                        <Card.Title>Profile</Card.Title>
                        <Card.Text>
                          Manage your account settings and preferences.
                        </Card.Text>
                        <Button variant="primary">View Profile</Button>
                      </Card.Body>
                    </Card>
                  </div>
                  
                  <div className="col-md-4 mb-3">
                    <Card>
                      <Card.Body>
                        <Card.Title>Settings</Card.Title>
                        <Card.Text>
                          Customize your application settings.
                        </Card.Text>
                        <Button variant="primary">Settings</Button>
                      </Card.Body>
                    </Card>
                  </div>
                  
                  <div className="col-md-4 mb-3">
                    <Card>
                      <Card.Body>
                        <Card.Title>Analytics</Card.Title>
                        <Card.Text>
                          View your usage statistics and insights.
                        </Card.Text>
                        <Button variant="primary">View Analytics</Button>
                      </Card.Body>
                    </Card>
                  </div>
                </div>

                <hr className="my-4" />
                
                <div className="alert alert-info">
                  <h5>User Information</h5>
                  <Row>
                    <Col md={6}>
                      <p><strong>Email:</strong> {currentUser?.email}</p>
                      <p><strong>Email Verified:</strong> {currentUser?.emailVerified ? 'Yes' : 'No'}</p>
                      <p><strong>User ID:</strong> {currentUser?.uid}</p>
                    </Col>
                    <Col md={6}>
                      {(() => {
                        const userDetails = JSON.parse(localStorage.getItem('userDetails') || '{}');
                        return (
                          <>
                            {userDetails.fullName && (
                              <p><strong>Full Name:</strong> {userDetails.fullName}</p>
                            )}
                            {userDetails.phone && (
                              <p><strong>Phone:</strong> {userDetails.phone}</p>
                            )}
                            {userDetails.dateOfBirth && (
                              <p><strong>Date of Birth:</strong> {new Date(userDetails.dateOfBirth).toLocaleDateString()}</p>
                            )}
                          </>
                        );
                      })()}
                    </Col>
                  </Row>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}