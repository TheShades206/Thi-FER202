import React, { useContext } from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import { BoxProvider } from '../context/ContextProvider';

function ProductList() {
    const {listProduct} = useContext(BoxProvider);
  
    return (
    <>
        <Container fluid>
            <Row>
                <h1>Product List</h1>
                <Col md={6}>
                
                </Col>
                <Col md={6}>
                </Col>
            </Row>
        </Container>
    </>
  ) 
}

export default ProductList;