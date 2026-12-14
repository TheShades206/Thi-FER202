import React, { useContext, useState } from "react";
import {
  Badge,
  Button,
  Container,
  Navbar,
  Row,
  Form,
  Col,
  Card,
} from "react-bootstrap";
import { BoxProvider } from "../context/ContextProvider";
import { useNavigate, useSearchParams } from "react-router-dom";

function Lecturer() {
  const { listSubjects, listClasses } = useContext(BoxProvider);
  const navigate = useNavigate();
  const [searchParam, setSearchParam] = useSearchParams();
  const [nameFilter, setNameFilter] = useState("");
  const [selectedSub, setSelectedSub] = useState(
    searchParam.get("subject") || "",
  );

  const listClassesFinal = listClasses.filter((item) => {
    const subject = listSubjects.find((sub) => sub.id === item.subjectId);
    const checkName =
      nameFilter.toLowerCase() === "" ||
      item.lecturerName.toLowerCase().startsWith(nameFilter.toLowerCase());

    const checkSubject = selectedSub === "" || subject.code === selectedSub;

    return checkName && checkSubject;
  });
  return (
    <>
      <Container fluid>
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand>Lecturer Workload</Navbar.Brand>
            <Badge>http://localhost:3000/lecturers</Badge>
          </Container>
        </Navbar>
        <h1>Lecturer Workload</h1>
        <p>Aggregate teaching load derived from the classes collection</p>
        <Row className="mb-3">
          <Form>
            <Form.Group className="d-flex gap-3">
              <Form.Control
                type="text"
                placeholder="Search by name..."
                value={nameFilter}
                onChange={(e) => setNameFilter(e.target.value)}
              ></Form.Control>
              <Form.Select
                style={{ maxWidth: "150px" }}
                value={selectedSub}
                onChange={(e) => setSelectedSub(e.target.value)}
              >
                <option value="">All Subjects</option>
                {[...new Set(listSubjects.map((su) => su.code))].map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Form>
        </Row>
        <Row className="mb-3">
          {listClassesFinal.map((item) => {
            const subject = listSubjects.find(
              (sub) => sub.id === item.subjectId,
            );

            const enrolledCount = item.enrollments.filter(
              (e) => e.status === "enrolled",
            ).length;

            return (
              <Col key={item.id} md={3} className="mb-3">
                <Card>
                  <Card.Body>
                    <Card.Title>{item.lecturerName}</Card.Title>
                    <Card.Text>
                      Subjects: <strong>{subject.code}</strong>
                    </Card.Text>
                    <Card.Text>
                      Total Classes:<strong>1</strong>{" "}
                    </Card.Text>
                    <Card.Text>
                      Total Credits: <strong>{subject.credits}</strong>
                    </Card.Text>
                    <Card.Text>
                      Total Enrolled Students: <strong>{enrolledCount}</strong>
                    </Card.Text>
                    <Button
                      onClick={() =>
                        navigate(`subjects/${subject.id}/curriculum`)
                      }
                      variant="primary"
                      className=""
                      style={{ width: "300px", textAlign: "center" }}
                    >
                      <strong>View Curriculum</strong>
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>
    </>
  );
}

export default Lecturer;
