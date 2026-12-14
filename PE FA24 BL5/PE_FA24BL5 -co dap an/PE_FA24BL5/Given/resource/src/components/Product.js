import { useContext, useState } from "react";
import { Button, Col, Container, Row, Table } from "react-bootstrap";
import { BoxProvider } from "../context/ContextProvider";

export const Product = () => {
  const { listProduct } = useContext(BoxProvider);
  const [search, setSearch] = useState("");

  const filterProducts = listProduct.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>

      <Container fluid>
      <div className="product-header">
        <p
          style={{
            fontSize: "25px",
            paddingBottom: "20px",
          }}
        >
          Product List
        </p>
      </div>

        <Row>
          <Col md={6}>
          
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 12px",
                marginBottom: "12px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                fontSize: "14px",
              }}
            />
            <div>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Id</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Functions</th>
                  </tr>
                </thead>
                <tbody>
                  {filterProducts.map((product) => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>{product.title}</td>
                      <td>{product.category}</td>
                      <td>{product.price}</td>
                      <td>
                        <Button>View Details</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Col>
          <Col md={6}>
                <h3><strong>Review Detils</strong></h3>
                <p>Please select a product</p>
          </Col>
        </Row>
      </Container>
    </>
  );
};
