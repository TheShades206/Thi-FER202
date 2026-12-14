import React, { useContext, useState } from "react";
import { Button, Card, Container, Form } from "react-bootstrap";
import { BoxProvider } from "../context/ContextProvider";
import { useNavigate } from "react-router-dom";

function Login() {
  const { listAccount } = useContext(BoxProvider);
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    const account = listAccount.find((item) => {
      return item.email === username.trim() && item.password === password;
    });

    if (!account) {
      setError("Email not correct");
      return;
    }

    const user = {
      id: account.id,
      email: account.email,
      fullName: account.fullName,
      role: account.role,
      status: account.status,
    };

    localStorage.setItem("user", JSON.stringify(user));

    navigate("/syllabus");
  };
  return (
    <>
      <Container fluid>
        <Card>
          <Card.Body>
            <h1>Sign in</h1>
            <Form onSubmit={handleLogin}>
              <Form.Group>
                <h3>Email</h3>
                <Form.Control
                  type="email"
                  placeholder="Enter email..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <h3>Password</h3>
                <Form.Control
                  type="password"
                  placeholder="Enter password..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Button type="submit">Login</Button>
              </Form.Group>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}
export default Login;
