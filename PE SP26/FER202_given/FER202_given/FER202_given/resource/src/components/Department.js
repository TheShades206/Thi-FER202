import { useContext } from "react";
import { Container, Row, Col, Table, Button } from "react-bootstrap";
import { BoxProvider } from "../context/ContextProvider";

export const Department = () => {
  const { departments,employees } = useContext(BoxProvider);

  const newDepartmentList = departments.map((department) =>{
      const manager = employees.find((employee) => employee.id == department.managerId);
      return {
        ...department,
        managerName: manager 
        ? `${manager.empName.firstName} ${manager.empName.lastName} `
        : 'Not found' 
      }
  });
  return (
    <>
      <div className="department">
        <p
          style={{
            fontSize: "25px",
            textAlign: "center",
            fontWeight: "bold",
            borderBottom: "1px solid #ccc",
            paddingBottom: "20px",
          }}
        >
          COMPANY MANAGEMENT
        </p>
      </div>

      <Container fluid>
        <Row>
          <Col md={3}>
            <div className="department-list">
              <div className="department-list-header">
                <p style={{ fontSize: "25px", fontWeight: "500" }}>
                  Department List
                </p>
              </div>
              <div className="department-list-table">
                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>DepName</th>

                      <th>Manager</th>

                      <th>Employees</th>
                    </tr>
                  </thead>
                  <tbody>
                    {newDepartmentList.map((department) => (
                      <tr>
                        <td>{department.depName}</td>
                        <td>{department.managerName}</td>
                        <td>
                          <Button>View</Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};
