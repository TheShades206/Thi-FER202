import React, { useContext, useState } from "react";
import {
  Button,
  Col,
  Container,
  Form,
  FormControl,
  InputGroup,
  Row,
  Table,
} from "react-bootstrap";
import { BoxProvider } from "../context/ContextProvider";
import instance from "../ultis/index";
const Products = () => {
  const { listProduct } = useContext(BoxProvider);
  const [searchTerm, setSearchTerm] = useState("");
  // State lưu thông tin sản phẩm đang được chọn xem chi tiết
  const [selectedProduct, setSelectedProduct] = useState(null);
  const handleView = (id) => {
    instance
      .get(`/products/${id}`)
      .then((res) => {
        setSelectedProduct(res.data); // Lưu dữ liệu trả về từ API vào state
      })
      .catch((err) => {
        console.log("Lỗi khi lấy chi tiết sản phẩm:", err);
      });
  };
  const filteredProduct = listProduct
    ? listProduct.filter((item) => {
        //serch
        const matchesSearch = item.title
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

        return matchesSearch;
      })
    : [];
  return (
    <>
      <h1 style={{ marginLeft: "30px", marginTop: "30px" }}>Products List</h1>
      <Container fluid>
        {" "}
        {/* fluid="md": Mở rộng full màn hình trừ khi ở màn hình md (máy tính) trở lên */}
        <Row className="mb-3">
          {/* Cột chiếm 8/12 phần ở màn hình to, và full 12 phần ở Mobile */}
          <Col md={6}>
            <InputGroup>
              {/* <InputGroup.Text id="search-addon" className="bg-dark text-white"></InputGroup.Text> */}
              <FormControl
                style={{
                  maxWidth: "60%",
                  margin: "0 auto",
                  marginBottom: "20px",
                }}
                aria-label="Search recipes"
                aria-describedby="search-addon"
                placeholder="Enter title search .."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} // Cập nhật từ khóa liên tục khi gõ
              />
            </InputGroup>
            <Table striped bordered hover responsive variant="light">
              <thead className="table-white">
                <tr>
                  <th>id</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Function</th>
                </tr>
              </thead>
              <tbody>
                {filteredProduct.length > 0 ? (
                  filteredProduct.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="fw-bold text-dark">{item.id}</div>
                        {/* <div className="text-muted small">
                          Title: {item.title} minutes
                        </div>
                        <div className="text-muted small">
                          Category: {item.category} minutes
                        </div> */}
                      </td>
                      <td className="text-dark">{item.title}</td>
                      <td className="text-dark">{item.category}</td>

                      <td className="text-dark">{item.price}</td>
                      <td>
                        <Button
                          variant="outline-dark"
                          size="sm"
                          onClick={() => handleView(item.id)}
                        >
                          View Details
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center text-dark py-4">
                      Không tìm thấy !
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Col>
          <Col md={6}>
            <h4 className="fw-bold">Reviews details:</h4>
            {!selectedProduct ? (
              <p className="text-muted">Please select a product!</p>
            ) : (
              // Nếu đã có selectedProduct thì hiển thị thông tin ở đây
              <div>
                <p>
                  <strong>ProductId:</strong> {selectedProduct.id}
                </p>
                <p>
                  <strong>Title:</strong> {selectedProduct.title}
                </p>
                <p>
                  <strong>Category:</strong> {selectedProduct.category}
                </p>
                <p>
                  <strong>Price:</strong> {selectedProduct.price}
                </p>
                <Form className="mb-4">
                  <h5 className="fw-bold">Add a new Review</h5>

                  {/* tên */}
                  <Form.Group className="mb-2">
                    <Form.Label className="mb-1">Reviewer Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter Reviewer's name"
                    />
                  </Form.Group>

                  {/* cmt */}
                  <Form.Group className="mb-3">
                    <Form.Label className="mb-1">Comment</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={2}
                      placeholder="Enter comment"
                    />
                  </Form.Group>

                  {/* 3. Các nút chọn Rating từ 1 đến 5 */}
                  <Form.Group className="mb-3">
                    <Form.Label className="me-3">Rating</Form.Label>
                    {[1, 2, 3, 4, 5].map((num) => (
                      <Form.Check
                        inline
                        key={num}
                        label={num}
                        name="ratingGroup"
                        type="radio"
                        id={`rating-${num}`}
                        defaultChecked={num === 5} // Mặc định tích sẵn ô số 5
                      />
                    ))}
                  </Form.Group>

                  {/* 4. Nút bấm gửi */}
                  <Button variant="dark" type="button" size="sm">
                    Send Review
                  </Button>
                </Form>

                {/* Các phần tiếp theo như bảng Review và Form sẽ code ở trong này */}
                {selectedProduct.reviews &&
                selectedProduct.reviews.length > 0 ? (
                  <Table striped bordered hover size="sm" className="mb-3">
                    <thead>
                      <tr>
                        <th>ReviewerName</th>
                        <th>Comment</th>
                        <th>Date</th>
                        <th>Rating</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedProduct.reviews.map((rev, index) => (
                        <tr key={index}>
                          <td>{rev.reviewerName}</td>
                          <td>{rev.comment}</td>
                          {/* Định dạng lại ngày tháng cho dễ nhìn hoặc để nguyên rev.date  */}
                          <td>
                            {new Date(rev.date).toLocaleDateString("vi-VN")}
                          </td>
                          <td>{rev.rating}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                ) : (
                  <p className="text-muted small">No reviews yet.</p>
                )}
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Products;
