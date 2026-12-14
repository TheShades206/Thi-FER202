import React, { useContext, useState } from "react";
import { Button, Card, Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { BoxProvider } from "../context/ContextProvider";

function Login() {
  const navigate = useNavigate();
  const { getAccounts } = useContext(BoxProvider);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const accounts = await getAccounts();
      const account = accounts.find(
        (item) => item.email === email.trim() && item.password === password,
      );
      if (!account) {
        setError("Email hoặc mật khẩu không đúng");
      } else if (account.status?.toLowerCase() === "inactive") {
        setError("Tài khoản đã bị khóa");
      } else if (!["Student", "Lecturer"].includes(account.role)) {
        setError("Tài khoản không có quyền truy cập");
      } else {
        const { password: ignored, ...session } = account;
        localStorage.setItem("user", JSON.stringify(session));
        navigate("/syllabus");
      }
    } catch {
      setError("Không thể kết nối đến máy chủ. Vui lòng thử lại.");
    }
  };

  return (
    <Container>
      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <h2 className="text-center mb-4">Sign In</h2>
          <Form onSubmit={handleLogin}>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>
            {error && (
              <p className="text-danger" role="alert">
                {error}
              </p>
            )}
            <Button type="submit" className="w-100">
              Login
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
export default Login;
