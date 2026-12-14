import React, { useContext, useState } from "react";
import { Badge, Button, Container, Form, Row, Table } from "react-bootstrap";
import { BoxProvider } from "../context/ContextProvider";
import { useNavigate, useSearchParams } from "react-router-dom";

function Classes() {
  const { listSubject, listClasses } = useContext(BoxProvider);
  const navigate = useNavigate();
  const [searchParam, setSearchParam] = useSearchParams();

  const [selectedStatus, setSelectedStatus] = useState(
    searchParam.get("status") || "All",
  );
  const [selectedSub, setSelectedSub] = useState("");

  const listClassesFinal = listClasses.filter((c) => {
    const subject = listSubject.find((sub) => sub.id === c.subjectId);

    const checkSubject =
      selectedSub.toLowerCase() === "" ||
      subject.name.toLowerCase() === selectedSub.toLowerCase();

    const checkStatus =
      selectedStatus === "All" ||
      c.status.toLowerCase() === selectedStatus.toLowerCase();

    return checkSubject && checkStatus;
  });
  return (
    <>
      <div className="d-flex shadow-sm align-items-center gap-4 py-3 ">
        <h1>Attendance System</h1>
        <Badge bg="primary" className="px-3 py-2 rounded text-white fw-semibold">
          {" "}
          Classes{" "}
        </Badge>
      </div>

      <Container>
        {/* Tieu de  */}
        <Row className="mb-3 mt-3">
          <h2>Student List</h2>
          <p>Manage and view attendance by classes</p>
        </Row>
        {/* Fitler */}
        <Row className="mb-3">
          <div>
            <Form>
              <Form.Group className="d-flex gap-3">
                <Form.Select
                  style={{ maxWidth: "150px" }}
                  value={selectedSub}
                  onChange={(e) => setSelectedSub(e.target.value)}
                >
                  <option value="">All Subjects</option>
                  {[...new Set(listSubject.map((su) => su.name))].map(
                    (name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ),
                  )}
                </Form.Select>

                {["All", "OPEN", "CLOSED"].map((status) => (
                  <Form.Check
                    key={status}
                    type="radio"
                    name="status"
                    label={status}
                    value={status}
                    checked={selectedStatus === status}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                  />
                ))}
              </Form.Group>
            </Form>
          </div>
        </Row>
        <Row className="mb-3">
          <Table striped bordered hover responsive variant="light">
            <thead className="table-white">
              <tr>
                <th>No</th>
                <th>Classname</th>
                <th>Subject</th>
                <th>Lecturer</th>
                <th>Enrolled</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {listClassesFinal.map((item, index) => {
                // tim subject co id trung voi phan tu subject id trong database classes
                const subject = listSubject.find(
                  (sub) => sub.id === item.subjectId,
                );

                //tinh so lan enroll = cach kiem tra 
                const enrolledCount = item.enrollments.filter(
                  (e) => e.status === "enrolled",
                ).length;
                return (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.className}</td>
                    <td>{subject.name}</td>
                    <td>{item.lecturerName}</td>
                    <td>{enrolledCount}</td>
                    <td>
                      <Badge
                        bg={item.status === "OPEN" ? "success" : "secondary"}
                        className="m-2 me-5"
                      >
                        {item.status}
                      </Badge>
                    </td>
                    <td>
                      <Button
                        onClick={() =>
                          navigate(`/classes/${item.id}/attendance-summary`)
                        }
                        bg="primary"
                      >
                        {" "}
                        View Summary
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </Row>
      </Container>
    </>
  );
}

export default Classes;
