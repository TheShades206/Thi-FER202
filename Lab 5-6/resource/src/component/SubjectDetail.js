import React, { useContext, useEffect, useState } from "react";
import {
  Alert,
  Button,
  Container,
  Form,
  Navbar,
  Spinner,
} from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { BoxProvider } from "../context/ContextProvider";

const fields = [
  ["code", "Code"],
  ["name", "Name"],
  ["curriculum", "Curriculum"],
  ["semester", "Semester"],
  ["credits", "Credits"],
  ["preRequisites", "Pre-requisites (separate with commas)"],
  ["description", "Description"],
];

function SubjectDetail() {
  const { id } = useParams();
  const { getSubject, updateSubject, deleteSubject } = useContext(BoxProvider);
  const navigate = useNavigate();
  const [subject, setSubject] = useState(null);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getSubject(id)
      .then((data) =>
        setSubject({
          ...data,
          preRequisites: (data.preRequisites || []).join(", "),
        }),
      )
      .catch(() => setError("Không thể tải thông tin môn học."));
  }, [id, getSubject]);

  const save = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const payload = {
        ...subject,
        semester: Number(subject.semester),
        credits: Number(subject.credits),
        preRequisites: subject.preRequisites
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      };
      const data = await updateSubject(id, payload);
      setSubject({
        ...data,
        preRequisites: (data.preRequisites || []).join(", "),
      });
      setEditing(false);
    } catch {
      setError("Không thể lưu môn học. Vui lòng thử lại.");
    } finally {
      setBusy(false);
    }
  };
  const remove = async () => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa môn học này?")) return;
    setBusy(true);
    setError("");
    try {
      await deleteSubject(id);
      navigate("/syllabus");
    } catch {
      setError("Không thể xóa môn học. Vui lòng thử lại.");
      setBusy(false);
    }
  };

  return (
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>Subject Detail Management</Navbar.Brand>
          <Button variant="outline-light" onClick={() => navigate("/syllabus")}>
            Back to List
          </Button>
        </Container>
      </Navbar>
      <Container className="py-4" style={{ maxWidth: 700 }}>
        <h2 className="mb-4">Subject Information</h2>
        {error && <Alert variant="danger">{error}</Alert>}
        {!subject && !error && <Spinner animation="border" />}
        {subject && (
          <Form onSubmit={save}>
            {fields.map(([key, label]) => (
              <Form.Group className="mb-3" controlId={key} key={key}>
                <Form.Label>{label}</Form.Label>
                <Form.Control
                  as={key === "description" ? "textarea" : "input"}
                  type={
                    ["semester", "credits"].includes(key) ? "number" : "text"
                  }
                  min={["semester", "credits"].includes(key) ? 1 : undefined}
                  value={subject[key] ?? ""}
                  readOnly={!editing}
                  required={key !== "preRequisites"}
                  onChange={(e) =>
                    setSubject({ ...subject, [key]: e.target.value })
                  }
                />
              </Form.Group>
            ))}
            <div className="d-flex justify-content-between">
              {editing ? (
                <Button type="submit" disabled={busy}>
                  Save
                </Button>
              ) : (
                <Button type="button" onClick={() => setEditing(true)}>
                  Edit
                </Button>
              )}
              <Button
                variant="danger"
                type="button"
                disabled={busy}
                onClick={remove}
              >
                Delete
              </Button>
            </div>
          </Form>
        )}
      </Container>
    </>
  );
}
export default SubjectDetail;
