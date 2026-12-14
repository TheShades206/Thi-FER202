import { useContext, useState } from "react"
import { BoxProvider } from "../context/ContextProvider"
import { Card, Col, Container, Row, Form, Button } from "react-bootstrap";

export const Movies = () => {
    const { listMovies } = useContext(BoxProvider);
    const [selectedGenre, setSelectedGenre] = useState("All Genres");
    const [selectedYear, setSelectedYear] = useState("All Years");
    const [searchTerm, setSearchTerm] = useState("");

    // Lấy danh sách genres và releaseYears độc nhất từ dữ liệu movies
    const genres = ["All Genres", ...new Set(listMovies.flatMap(m => m.genre))];
    const years = ["All Years", ...new Set(listMovies.flatMap(m => m.releaseYear.toString()))];

    // Lọc phim theo điều kiện
    const filteredMovies = listMovies.filter(movie => {
        const matchGenre = selectedGenre === "All Genres" || movie.genre === selectedGenre;
        const matchYear = selectedYear === "All Years" || movie.releaseYear.toString() === selectedYear;
        const matchSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchGenre && matchYear && matchSearch;
    });

    // Sắp xếp phim theo rating giảm dần
    const sortedMovies = [...filteredMovies].sort((a, b) => b.rating - a.rating);

    return (
        <Container>
            <h1 style={{ textAlign: "center" }} className="mb-4">Movie List</h1>
            
            {/* Thanh bộ lọc */}
            <Row >
                <Col md={3}>
                    <Form.Select 
                        value={selectedGenre} 
                        onChange={(e) => setSelectedGenre(e.target.value)}
                    >
                        {genres.map(g => (
                            <option key={g} value={g}>{g}</option>
                        ))}
                    </Form.Select>
                </Col>
                <Col md={3}>
                    <Form.Select 
                        value={selectedYear} 
                        onChange={(e) => setSelectedYear(e.target.value)}
                    >
                        {years.map(y => (
                            <option key={y} value={y}>{y}</option>
                        ))}
                    </Form.Select>
                </Col>
                <Col md={6}>
                    <Form.Control 
                        type="text" 
                        placeholder="Enter title to search" 
                        value={searchTerm} 
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </Col>
            </Row>

            {/* Nút Book Ticket */}
            <Row>
                <Col className="text-end">
                    <Button >Book Ticket</Button>
                </Col>
            </Row>

            {/* Danh sách phim */}
            <Row>
                {sortedMovies.map((movie) => (
                    <Col md={3} key={movie.id} >
                        <Card className="h-100">
                            <Card.Img
                                variant="top"
                                src={require(`../images/${movie.poster}`)}
                                alt={movie.title}
                                style={{ height: "250px", objectFit: "cover" }}
                            />
                            <Card.Body>
                                <Card.Title className="fw-bold">{movie.title}</Card.Title>
                                <p>Genre: {movie.genre}</p>
                                <p>Release year: {movie.releaseYear}</p>
                                <p>Duration: {movie.duration}</p>
                                <p>Rating: {movie.rating}</p>
                                <p>Booked: {movie.booked}</p>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    )
}