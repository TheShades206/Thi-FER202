import React, { useContext, useEffect, useState } from "react";
import { Alert, Button, Container, Form, Navbar, Table } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { BoxProvider } from "../context/ContextProvider";

function Syllabus() {
  const navigate = useNavigate();
  const { subjects, getSubjects } = useContext(BoxProvider);
  const [field, setField] = useState("code");
  const [keyword, setKeyword] = useState("");
  const [query, setQuery] = useState({ field: "code", keyword: "" });
  const [error, setError] = useState("");
  let user = {};
  try {
    user = JSON.parse(localStorage.getItem("user")) || {};
  } catch {
    /* invalid session */
  }

  useEffect(() => {
    getSubjects().catch(() => setError("Không thể tải danh sách môn học."));
  }, [getSubjects]);

  const filtered = subjects.filter((subject) =>
    String(subject[query.field] || "")
      .toLowerCase()
      .includes(query.keyword.toLowerCase()),
  );
  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <>
      <Navbar bg="dark" variant="dark" expand="sm">
        <Container fluid>
          <Navbar.Brand>FPT Education Learning Materials Portal</Navbar.Brand>
          <div className="d-flex align-items-center gap-3 text-white">
            <span>
              Hello, {user.fullName} ({user.role})
            </span>
            <Button variant="outline-light" onClick={logout}>
              Logout
            </Button>
          </div>
        </Container>
      </Navbar>
      <Container className="py-4">
        <h2 className="mb-4">Syllabus Management</h2>
        <Form
          className="d-flex flex-wrap align-items-center gap-2 mb-4"
          onSubmit={(e) => {
            e.preventDefault();
            setQuery({ field, keyword: keyword.trim() });
          }}
        >
          <Form.Group
            controlId="searchField"
            className="d-flex align-items-center gap-2"
          >
            <Form.Label className="mb-0 text-nowrap">Search by:</Form.Label>
            <Form.Select
              value={field}
              onChange={(e) => setField(e.target.value)}
            >
              <option value="code">Code</option>
              <option value="name">Name</option>
            </Form.Select>
          </Form.Group>
          <Form.Group
            controlId="keyword"
            className="d-flex align-items-center gap-2"
          >
            <Form.Label className="mb-0 text-nowrap">Keyword</Form.Label>
            <Form.Control
              placeholder="Enter keyword"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              style={{width: "700px" }}
            />
          </Form.Group>
          <Button type="submit">Search</Button>
        </Form>
        <h4>Subject List</h4>
        {error && <Alert variant="danger">{error}</Alert>}
        <Table striped bordered hover responsive>
          <thead >
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Curriculum</th>
              <th>Semester</th>
              <th>Credits</th>
              <th>Pre-requisites</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((subject) => (
              <tr key={subject.id}>
                <td>
                  <Link to={`/subject/${subject.id}`}>{subject.code}</Link>
                </td>
                <td>{subject.name}</td>
                <td>{subject.curriculum}</td>
                <td>{subject.semester}</td>
                <td>{subject.credits}</td>
                <td>{subject.preRequisites?.join(", ") || "None"}</td>
                <td>{subject.description}</td>
              </tr>
            ))}
          </tbody>
        </Table>
        {!error && filtered.length === 0 && <p>No subjects found.</p>}
      </Container>
    </>
  );
}
export default Syllabus;
