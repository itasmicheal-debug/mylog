import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import './Landing.css';

export default function Landing() {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="hero-content">
              <h1 className="display-4 fw-bold text-white mb-4">
                Welcome to MyApp
              </h1>
              <p className="lead text-white mb-4">
                Experience seamless authentication and powerful features designed 
                to enhance your productivity and simplify your workflow.
              </p>
              <div className="hero-buttons">
                <Link to="/signup">
                  <Button variant="primary" size="lg" className="me-3">
                    Get Started
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline-light" size="lg">
                    Log In
                  </Button>
                </Link>
              </div>
            </Col>
            <Col lg={6} className="hero-image">
              <div className="hero-visual">
                <div className="visual-circle"></div>
                <div className="visual-square"></div>
                <div className="visual-triangle"></div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="features-section py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold">Powerful Features</h2>
            <p className="text-muted">Everything you need to get started</p>
          </div>
          
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 feature-card">
                <Card.Body className="text-center">
                  <div className="feature-icon mb-3">
                    <i className="bi bi-shield-check"></i>
                  </div>
                  <Card.Title>Secure Authentication</Card.Title>
                  <Card.Text>
                    Enterprise-grade security with Firebase Authentication. 
                    Your data is always protected with industry-standard encryption.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-4">
              <Card className="h-100 feature-card">
                <Card.Body className="text-center">
                  <div className="feature-icon mb-3">
                    <i className="bi bi-bootstrap"></i>
                  </div>
                  <Card.Title>Beautiful Interface</Card.Title>
                  <Card.Text>
                    Stunning, responsive design built with Bootstrap. 
                    Looks great on any device and screen size.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            
            <Col md={4} className="mb-4">
              <Card className="h-100 feature-card">
                <Card.Body className="text-center">
                  <div className="feature-icon mb-3">
                    <i className="bi bi-gear"></i>
                  </div>
                  <Card.Title>Easy Management</Card.Title>
                  <Card.Text>
                    Intuitive dashboard and user management tools. 
                    Everything you need at your fingertips.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={8}>
              <h3 className="fw-bold mb-2">Ready to get started?</h3>
              <p className="text-muted mb-0">
                Join thousands of users who trust our platform for their authentication needs.
              </p>
            </Col>
            <Col lg={4} className="text-lg-end mt-3 mt-lg-0">
              <Link to="/signup">
                <Button variant="primary" size="lg">
                  Create Your Account
                </Button>
              </Link>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}