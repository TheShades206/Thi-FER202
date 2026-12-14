import React, { useContext, useEffect, useState } from "react";
import { Alert, Button, Container, Form, Navbar } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { BoxProvider } from "../context/ContextProvider";
import instance from "../utils";

function SubjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setListSubject } = useContext(BoxProvider);
  const [subject, setSubject] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  let user = null;
  try { user = JSON.parse(localStorage.getItem("user") || "null"); } catch { user = null; }
  const isLecturer = user?.role === "Lecturer";

  useEffect(() => {
    setSubject(null);
    setError("");
    instance.get("/subjects/" + id)
      .then((res) => setSubject({ ...res.data, preRequisites: (res.data.preRequisites || []).join(", ") }))
      .catch(() => setError("Kh?ng th? t?i th?ng tin m?n h?c."));
  }, [id]);

  const handleChange = (e) => {
    setSubject({ ...subject, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!isLecturer || busy) return;
    setBusy(true);
    setError("");
    const updatedSubject = {
      ...subject,
      semester: Number(subject.semester),
      credits: Number(subject.credits),
      preRequisites: subject.preRequisites.split(",").map((item) => item.trim()).filter(Boolean)
    };
    try {
      const res = await instance.put("/subjects/" + id, updatedSubject);
      setListSubject((list) => list.map((item) => item.id === id ? res.data : item));
      setSubject({ ...res.data, preRequisites: (res.data.preRequisites || []).join(", ") });
      setIsEditing(false);
    } catch {
      setError("Kh?ng th? l?u m?n h?c.");
    } finally { setBusy(false); }
  };

  const handleDelete = async () => {
    if (!isLecturer || busy) return;
    if (!window.confirm("B?n c? ch?c ch?n mu?n x?a m?n h?c n?y?")) return;
    setBusy(true);
    setError("");
    try {
      await instance.delete("/subjects/" + id);
      setListSubject((list) => list.filter((item) => item.id !== id));
      navigate("/syllabus");
    } catch {
      setError("Kh?ng th? x?a m?n h?c.");
      setBusy(false);
    }
  };

  const fields = [
    ["code", "Code"], ["name", "Name"], ["curriculum", "Curriculum"],
    ["semester", "Semester"], ["credits", "Credits"],
    ["preRequisites", "Pre-requisites (separate with commas)"], ["description", "Description"]
  ];

  return (
    <>
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand>Subject Detail Management</Navbar.Brand>
          <Button variant="outline-light" onClick={() => navigate("/syllabus")}>Back to List</Button>
        </Container>
      </Navbar>
      <Container className="my-4" style={{ maxWidth: "700px" }}>
        <h2>Subject Information</h2>
        {error && <Alert variant="danger">{error}</Alert>}
        {!subject && !error && <p>?ang t?i d? li?u...</p>}
        {subject && <Form onSubmit={handleSave}>
          {fields.map(([name, label]) => (
            <Form.Group className="mb-3" controlId={name} key={name}>
              <Form.Label>{label}</Form.Label>
              <Form.Control
                as={name === "description" ? "textarea" : "input"}
                type={name === "semester" || name === "credits" ? "number" : "text"}
                min={name === "semester" || name === "credits" ? 1 : undefined}
                name={name} value={subject[name] ?? ""} onChange={handleChange}
                readOnly={!isEditing || !isLecturer} required={name !== "preRequisites"}
              />
            </Form.Group>
          ))}
          <div className="d-flex justify-content-between">
            {isEditing ? <Button type="submit" disabled={!isLecturer || busy}>Save</Button> :
              <Button type="button" disabled={!isLecturer || busy} onClick={() => setIsEditing(true)}>Edit</Button>}
            <Button type="button" variant="danger" disabled={!isLecturer || busy} onClick={handleDelete}>Delete</Button>
          </div>
        </Form>}
      </Container>
    </>
  );
}
export default SubjectDetail;
