import React, { useContext, useState } from "react";
import { Container, Row, Form, Col, Card, Button } from "react-bootstrap";
import { BoxProvider } from "../context/ContextProvider";
import { useNavigate } from "react-router-dom";

function Movies() {
  const { listMovies } = useContext(BoxProvider);
  const navigate = useNavigate();
  const [nameFilter, setNameFilter] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  const listMoviesFinal = listMovies.filter((m) => {
    const checkName =
      nameFilter.toLowerCase() === "" ||
      m.title.toLowerCase().startsWith(nameFilter.toLowerCase());

    const checkGenre = selectedGenre === "" || m.genre === selectedGenre;

    //phần Year phải chuyển số năm thành chuỗi (String)
    const checkYear =
      selectedYear === "" || String(m.releaseYear) === selectedYear;
    //m.releaseYear == selectedYear : cách dùng khác thay "===" thành "==" do == có thể
    //chuyển sang giá trị kiểu khác

    return checkYear && checkName && checkGenre;
  });
  return (
    <>
      <div style={{ textAlign: "center" }}>
        <h1>Movie List</h1>
      </div>
      <Container>
        <Row className="m-3">
          <Form>
            <Form.Group className="d-flex gap-2">
              <Form.Select
                style={{ maxWidth: "300px" }}
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
              >
                <option value="">All Genres</option>
                {[...new Set(listMovies.map((su) => su.genre))].map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </Form.Select>
              <Form.Select
                style={{ maxWidth: "300px" }}
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
              >
                <option value="">All Years</option>
                {[...new Set(listMovies.map((su) => su.releaseYear))].map(
                  (releaseYear) => (
                    <option key={releaseYear} value={releaseYear}>
                      {releaseYear}
                    </option>
                  ),
                )}
              </Form.Select>
              <Form.Control
                type="text"
                placeholder="Search by name..."
                value={nameFilter}
                onChange={(e) => setNameFilter(e.target.value)}
              ></Form.Control>
            </Form.Group>
          </Form>
        </Row>
        <Row className="justify-content-end mb-3">
          <Button variant="primary" style={{ width: "150px" }}
            onClick={() => navigate("/booking/create")}
          >
            Book Tickets
          </Button>
        </Row>
        <Row>
          {listMoviesFinal.map((sp) => (
            <Col key={sp.id} md={3} className="mb-3">
              <Card className="shadow-sm h-100">
                <Card.Img
                  src={`/images/${sp.poster}`}
                  alt="sp.name"
                  style={{ width: "100%", height: "auto", objectFit: "cover" }}
                ></Card.Img>
                <Card.Body>
                  <Card.Title>{sp.title}</Card.Title>
                  <Card.Text>genre : {sp.genre}</Card.Text>
                  <Card.Text>release year : {sp.releaseYear}</Card.Text>
                  <Card.Text>duration : {sp.duration}</Card.Text>
                  <Card.Text>rating : {sp.rating}</Card.Text>
                  <Card.Text>booked : {sp.booked}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}

export default Movies;
