import React, { useContext, useState } from 'react'
import { Button, Container, Row } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { BoxProvider } from '../context/ContextProvider';

function ClassesDetail() {
    const navigate = useNavigate();
    const {listSubject, listClasses} = useContext(BoxProvider);
    const {id} = useParams();

    const [classDetail, setClassDetail] = useState("");
    const [subject, setSubject] = useState("");
    
  return (
    <>
        <Container fluid>
            {/* button quay ve  */}
            <Row>

            <Button onClick={() => navigate("/classes")}>
                ← Back to Classes
            </Button>
            </Row>
            {/* thong tin tieu de  */}
            <h2>

            </h2>
            <Row>

            </Row>

        </Container>
    </>
  )
}

export default ClassesDetail;