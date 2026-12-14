import { useContext, useState } from "react"
import { BoxProvider } from "../context/ContextProvider"
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap"
import { useNavigate } from "react-router-dom"

export const Product = () => {
    const { listProduct, listCategory, listBrand } = useContext(BoxProvider)
    // B1:Lưu lựa chọn của người dùng
    const [categoryFilter, setCategoryFilter] = useState("")
    const [brandFilter, setBrandFilter] = useState("")
    const navigate = useNavigate()

    const newListProduct = listProduct.map(product => {
        const brandName = listBrand.find(b => b.id === product.brand)
        const categoryName = listCategory.find(c => c.id === product.category)
        const newPrice = Math.round(product.price - ((product.price * product.discountPercentage) / 100))
        return {
            ...product,
            brandName: brandName.name,
            categoryName: categoryName.name,
            newPrice: newPrice
        }
    })
//B3 sản phẩm ra theo người dùng chọn
    const listFinalProduct = newListProduct.filter(product => {
        const checkCategory = categoryFilter === "" || categoryFilter.toLowerCase() === product.categoryName.toLowerCase()
        const checkBrand = brandFilter === "" || brandFilter.toLowerCase() === product.brandName.toLowerCase()
        return checkCategory && checkBrand
    })
    return (
        <>
            <h1 style={{ textAlign: "center" }}>List of Products</h1>
            <Container fluid="md">
                <Row className="mb-3">
                    {/* Filter */}
                    <Col md={2} >
                        {/* categories */}
                        <h3>Categories</h3>
                        <Form>
                            {listCategory.map((category) => (
                                <Form.Check
                                    key={category.id}
                                    type="radio"
                                    name="category"
                                    label={category.name}
                                    value={category.name}
                                    onChange={(e) => setCategoryFilter(e.target.value)}
                                />
                            ))}
                        </Form>
                        {/* brand */}
                        <h3>Brand</h3>
                        <Form>
                            {listBrand.map((brand) => (
                                <Form.Check
                                    key={brand.id}
                                    type="radio"
                                    name="brand"
                                    label={brand.name}
                                    value={brand.name}
                                    onChange={(e) => setBrandFilter(e.target.value)}
                                />
                            ))}
                        </Form>
                    </Col>
                    {/* Card */}
                    <Col md={10}>
                        <Row>
                            {listFinalProduct.map(product => (
                                <Col key={product.id} md={3} className="mb-3">
                                    <Card className="shadow-sm h-100">
                                        <Card.Img variant="top" src={`./images/${product.image}`}
                                            style={{ objectFit: "contain", width: "100%", height: "100%" }} />
                                        <Card.Body className="d-flex flex-column">
                                            <Card.Title className="text-center">{product.title}</Card.Title>
                                            <Card.Text>
                                                Brand: <strong>{product.brandName} </strong>
                                                <br></br>
                                                Category: <strong>{product.categoryName}</strong>
                                            </Card.Text>
                                            {/* gia */}
                                            <div>
                                                <p style={{ color: "blue", textDecoration: "line-through" }}>Price:{product.price} $</p>
                                                <p style={{ color: "red" }}>Discount:{product.discountPercentage} %</p>
                                                <p style={{ color: "blue" }}>New Price:{product.newPrice}$</p>

                                            </div>

                                            <Button variant="success" className="w-100"
                                            onClick={()=> {navigate(`/product/${product.id}`)}}
                                            >View Details</Button>
                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </Col>
                </Row>
            </Container>
        </>
    )
}