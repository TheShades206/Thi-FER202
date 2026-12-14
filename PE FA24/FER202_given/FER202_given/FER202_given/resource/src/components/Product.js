import { useContext, useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { BoxProvider } from "../context/ContextProvider";

export const Product = () => {
  const { listProducts, listCategories, listBrands } = useContext(BoxProvider);
  const [category, setCategories] = useState("");
  const [brand, setBrand] = useState("");
  const [search, setSearch] = useState("");

  const categoryList = listCategories;
  const brandList = listBrands;

  const filteredProducts = listProducts.filter((p) => {
    const matchCategory = category === "" || p.category == category;
    const matchBrand = brand === "" || p.brand == brand;
    const matchSearch = search === "" || p.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchBrand && matchSearch;
  });

  const getCategoryName = (id) => {
    const cat = listCategories.find((c) => c.id == id);
    return cat ? cat.name : id;
  };

  const getBrandName = (id) => {
    const brand = listBrands.find((b) => b.id == id);
    return brand ? brand.name : id;
  };

  return (
    <>
      <h1 style={{ textAlign: "center" }}>List of Products</h1>
      <Container>
        <Row>
          <Col md={3}>
            <h4>Categories</h4>
            {categoryList.map((c) => (
              <div key={c.id}>
                <input
                  type="radio"
                  name="categories"
                  onChange={() => setCategories(c.id)}
                />
                <label htmlFor={`${c.id}`}> {c.name}</label>
              </div>
            ))}

            <h4 >Brands</h4>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              style={{ width: "100%", padding: "6px" }}
            >
              <option value="">-- All Brands --</option>
              {brandList.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </Col>

          <Col md={9}>
            <input
              type="text"
              placeholder="Search product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ width: "100%", marginBottom: "16px", padding: "8px", boxSizing: "border-box" }}
            />
            <Row>
              {filteredProducts.map((product) => (
                <Col md={3} key={product.id} className="mb-3">
                  <Card>
                    <Card.Img
                      variant="top"
                      src={`/images/${product.image}`}
                      alt={product.title}
                      style={{ height: "200px", objectFit: "contain" }}
                    />
                    <Card.Body>
                      <Card.Title>{product.title}</Card.Title>
                      <p>Brand: {getBrandName(product.brand)}</p>
                      <p>Category: {getCategoryName(product.category)}</p>
                      <p>
                        <s>Price: $ {product.price}</s>
                      </p>
                      <p>Discount: {product.discountPercentage} %</p>
                      <p>
                        New price: ${(product.price *
                          (1 - product.discountPercentage / 100)
                        ).toFixed(0)}
                        
                      </p>
                      <Button variant="primary">View details</Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </>
  );
};
