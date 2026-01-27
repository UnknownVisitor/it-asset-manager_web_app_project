import { useState } from 'react';
import { Button, Form, Container, Card, Alert } from 'react-bootstrap';
import axios from 'axios';

interface Props {
  onLoginSuccess: (token: string) => void;
}

export const Login = ({ onLoginSuccess }: Props) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // 1. Strzał do API
      const res = await axios.post('http://localhost:3000/auth/login', { 
        username, 
        password 
      });
      // 2. Jak sukces, przekaż token wyżej
      onLoginSuccess(res.data.access_token);
    } catch (err) {
      setError('Błędny login lub hasło');
    }
  };

  const handleRegister = async () => {
    // Szybka rejestracja dla testów
    try {
      await axios.post('http://localhost:3000/auth/register', { username, password });
      alert('Zarejestrowano! Teraz się zaloguj.');
    } catch (err) {
      alert('Błąd rejestracji (może user już istnieje?)');
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
      <Card style={{ width: '400px' }} className="p-4 shadow">
        <h2 className="text-center mb-4">Logowanie</h2>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Login</Form.Label>
            <Form.Control 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Hasło</Form.Label>
            <Form.Control 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </Form.Group>
          <div className="d-grid gap-2">
            <Button variant="primary" type="submit">Zaloguj się</Button>
            <Button variant="secondary" onClick={handleRegister} type="button">Zarejestruj (Test)</Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
};