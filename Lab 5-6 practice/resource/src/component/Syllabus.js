import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { BoxProvider } from "../context/ContextProvider";
import { Button, Container, Form, Row, Table } from "react-bootstrap";

function Syllabus() {
  const { listSubject } = useContext(BoxProvider);

  const [keyword, setKeyword] = useState("");
  const [code, setCode] = useState("");

  return (
    <>
      <Container fluid>
        <Row>
          <h2>Syllabus Management</h2>
          <Form className="d-flex gap-2">
            <p><strong>Search by:</strong></p>
            <Form.Group className="d-flex gap-2">
              <Form.Select
                style={{ maxWidth: "150px" }}
                value={code}
                onChange={(e) => setCode(e.target.value)}
              >
                <option value="">Code</option>
                {[...new Set(listSubject.map((su) => su.code))].map(
                  (status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ),
                )}
              </Form.Select>
               <Form.Control
               style={{ width: "700px" }}
                type="text"
                placeholder="Enter keyword..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              ></Form.Control>
              <Button>Search</Button>
            </Form.Group>
          </Form>
        </Row>
        <Row className="m-4">
            <h2>Subject List</h2>
             <Table striped bordered hover>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Curriculum</th>
            <th>Semester</th>
            <th>Credits</th>
            <th>Pre-requistes</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {listSubject.map((item) => (
             <tr key={item.id}>
               <td><Link to={`/subject/${item.id}`}>{item.code}</Link></td>
               <td>{item.name}</td>
               <td>{item.curriculum}</td>
               <td>{item.semester}</td>
               <td>{item.credits}</td>
               <td>{item.preRequisites?.length > 0 ? item.preRequisites.join(", ") : "None"}</td>
             </tr>
          ))}
        </tbody>
      </Table>
        </Row>
      </Container>
    </>
  );
}

export default Syllabus;
