import { useContext } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { BoxProvider } from "../context/ContextProvider"
import { Button, Col, Container, Row } from "react-bootstrap"
import instance from "../utils"
export const ProducDetail = () => {
    const navigate = useNavigate()
    const { listProduct, setListProduct } = useContext(BoxProvider)
    // B4: lấy ra id của sản phẩm mà mình chọn
    const { id } = useParams()
    //B5: lấy ra sản phẩm có id bằng id lấy trên url thông qua use param
    const product = listProduct.find(p => p.id == id)
    //B6: validate khi mà load trang chưa kịp tìm sản phẩm sẽ báo lỗi
    if (!product) {
        return <h2>Không tìm thấy sản phẩm có ID : {id}</h2>
    }

    const handleRemove = async () => {
        const check = window.confirm("Do you want to delete this product ?")
        if (!check) return;
        try {
            await instance.delete(`/product/${product.id}`)
            const newListProduct = listProduct.filter((item) => item.id !== product.id)
            setListProduct(newListProduct)
            navigate("/")
        } catch (error) {
            console.log("Error: ", error);

        }
    }
    return (
        <>
            <Container fluid="md">
                <Row className="mb-3">
                    {/* image */}
                    <Col md={4} >
                        <div>
                            <img src={`/images/${product.image}`}
                                alt={product.title}
                                style={{ objectFit: "contain", width: "100%", height: "100%" }}
                            />
                        </div>
                    </Col>
                    {/* detail */}
                    <Col md={8}>
                        <div style={{ display: "flex", flexDirection: "column" }}>
                            <h2>Product Details: {product.title}</h2>
                            <strong>Id: {product.id} </strong>
                            <strong>Description: {product.description}</strong>
                            <p style={{ color: "blue", textDecoration: "line-through" }}>Price:{product.price} $</p>
                            <p style={{ color: "red" }}>Discount:{product.discountPercentage} %</p>
                            <p style={{ color: "blue" }}>New Price:{Math.round(product.price - ((product.price * product.discountPercentage) / 100))}$</p>
                            <p>Rating: {product.rating}</p>
                            <p>Stock: {product.stock}</p>
                        </div>
                        <div style={{ display: "flex", gap: "10px" }}>
                            <Button variant="success"
                                onClick={() => { navigate("/") }}
                            >Back to list </Button>
                            <Button variant="danger"
                                onClick={handleRemove}
                            >Delete </Button>
                        </div>
                    </Col>
                </Row>
            </Container>




        </>
    )
}