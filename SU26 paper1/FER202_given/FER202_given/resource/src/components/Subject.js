import { useContext, useState } from "react";
import { BoxProvider } from "../context/ContextProvider";
import {
  Badge,
  Button,
  Card,
  Col,
  Container,
  Form,
  Row,
} from "react-bootstrap";
import { useNavigate, useSearchParams } from "react-router-dom";

export const Subject = () => {
  const { listSubjects } = useContext(BoxProvider);

  //xu ly duong dan link
  const navigate = useNavigate();
  //B1:Dung useSearchParams de doc query string tren url

  const [searchParam] = useSearchParams();
  //B2 : Lay gia tri status tu URL = searchParams.get("status")
  //xu ly filter
  //B1 : Tao bien state de luu gia tri nguoi chon duoc nhap
  const [nameFilter, setNameFilter] = useState("");
  const [selectedSub, setSelectedSub] = useState(
    searchParam.get("status") || "",
  );

  const listSubjectsFinal = listSubjects.filter((subject) => {
    //Dung cho nguoi dung nhap vao
    const checkName =
      nameFilter.toLowerCase() === "" ||
      subject.name.toLowerCase().startsWith(nameFilter.toLowerCase());

    //Dung cho Status
    const checkStatus =
      selectedSub.toLowerCase() === "" ||
      subject.status.toLowerCase() === selectedSub.toLowerCase();

    return checkName && checkStatus;
  });
  return (
    <>
      {/* Tieu de */}
      <div className="bg-info-subtle">
        <Container className="d-flex gap-2">
          <h2 className="">Attendance System</h2>
          <Badge bg="secondary" className="ms-2">
            Subjects
          </Badge>
        </Container>
      </div>

      {/* Body */}
      <Container fluid="md">
        {/* Thong tin   */}
        <Row className="mb-3">
          <h1>Subject List</h1>
          <p>Browse and filter available subjects</p>
        </Row>
        {/* Filter  */}
        <Row className="mb-3">
          <Form>
            <Form.Group className="d-flex gap-2">
              {/* Input  */}
              <Form.Control
                type="text"
                placeholder="Search by name..."
                value={nameFilter}
                onChange={(e) => setNameFilter(e.target.value)}
              ></Form.Control>
              {/* Select */}
              <Form.Select
                style={{ maxWidth: "150px" }}
                value={selectedSub}
                onChange={(e) => setSelectedSub(e.target.value)}
              >
                <option value="">All Status</option>
                {[...new Set(listSubjects.map((su) => su.status))].map(
                  (status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ),
                )}
              </Form.Select>
            </Form.Group>
          </Form>
        </Row>
        {/* Noi dung              */}
        <Row className="mb-3">
          {listSubjectsFinal.map((sub) => (
            <Col key={sub.id} md={3} className="mb-3">
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <Card.Title>{sub.code}</Card.Title>
                  <Card.Text>{sub.name} </Card.Text>
                  <p>Credits: {sub.credits}</p>
                  <div className="d-flex ">
                    <Badge
                      bg={sub.status === "ACTIVE" ? "success" : "secondary"}
                      className="m-2 me-5"
                    >
                      {sub.status}
                    </Badge>
                    <Button
                      onClick={() => navigate(`subjects/${sub.id}/attendance`)}
                      variant="primary"
                      className=""
                    >
                      View Attendance
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};
