import { Button, Col, Container, Row, Table } from "react-bootstrap";
import { BoxProvider } from "../context/ContextProvider";
import { useContext, useState } from "react";

export const Recipes = () => {
  const { listRecipe } = useContext(BoxProvider);
  const [search, setSearch] = useState("");
  // checkbox → state là mảng [], cho phép chọn nhiều mục cùng lúc
  // dropdown → state là chuỗi "", chỉ chọn được 1 giá trị duy nhất
  const [cuisine, setCuishine] = useState("");
  const [mealType, setmealType] = useState([]);
  // radio → state là chuỗi "", chỉ chọn được 1 mục duy nhất
  const [tags, setTag] = useState("");

  const cuisineList = [...new Set(listRecipe.flatMap((r) => r.cuisine))];
  const mealTypeList = [...new Set(listRecipe.flatMap((r) => r.mealType))];
  const tagsList = [...new Set(listRecipe.flatMap((r) => r.tags))];

  const filterRecipe = listRecipe
    .filter((recipe) => recipe.name.toLowerCase().includes(search.toLowerCase()))
    // dropdown: so sánh chuỗi trực tiếp, chuỗi rỗng nghĩa là chưa chọn
    .filter((recipe) => cuisine === "" ? true : recipe.cuisine === cuisine)
    // checkbox: dùng mảng rỗng để kiểm tra "chưa chọn gì", dùng .some() để khớp nhiều giá trị
    .filter((recipe) => mealType.length === 0 ? true : recipe.mealType.some((m) => mealType.includes(m)))
    // radio: dùng chuỗi rỗng để kiểm tra "chưa chọn", dùng .includes() để khớp 1 giá trị
    .filter((recipe) => tags === "" ? true : recipe.tags.includes(tags))
    .sort((a, b) => b.rating - a.rating);

  return (
    <>
      <h1 style={{ textAlign: "center", fontSize: "15" }}>RECIPES FORUM</h1>
      <Container fluid>
        <Row>
          <Col md={3}>
            <h5>Cuisine</h5>
            {/* dropdown: chọn 1 cuisine, option đầu là "All" để reset về rỗng */}
            <select
              value={cuisine}
              onChange={(e) => setCuishine(e.target.value)}
            >
              <option value="">-- All --</option>
              {cuisineList.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <h5>Meal Type</h5>
            {mealTypeList.map((m) => (
              <div key={m}>
                <input
                  type="checkbox"
                  id={m}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setmealType([...mealType, m]);
                    } else {
                      setmealType(mealType.filter((item) => item !== m));
                    }
                  }}
                />
                <label htmlFor={m}> {m}</label>
              </div>
            ))}
          </Col>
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
            ></input>
            <Button style={{ float: "right" }}>Create Recipe</Button>
            <div>
              <Table striped borderless hover>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Recipes</th>
                    <th>Cuisine</th>
                    <th>MealType</th>
                    <th>Tags</th>
                    <th>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {filterRecipe.map((recipe) => (
                    <tr key={recipe.id}>
                      <td>
                        <img
                          src={require(`../images/${recipe.image}`)}
                          alt={recipe.name}
                          width={80}
                        />
                      </td>
                      <td>
                        <strong>{recipe.name}</strong>
                        <br />
                        <small>
                          Preparation Time: {recipe.prepTimeMinutes} minutes
                        </small>
                        <br />
                        <small>
                          Cook Time: {recipe.cookTimeMinutes} minutes
                        </small>
                      </td>
                      <td>{recipe.cuisine}</td>
                      <td>{recipe.mealType.join("; ")}</td>
                      <td>{recipe.tags.join("; ")}</td>
                      <td>{recipe.rating}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Col>
          <Col md={3}>
            <h5>Tags</h5>
            {tagsList.map((t) => (
              <div key={t}>
                {/* radio: thêm name="tags" để nhóm lại, onChange chỉ cần set thẳng giá trị */}
                <input
                  type="radio"
                  name="tags"
                  id={t}
                  onChange={() => setTag(t)}
                />
                <label htmlFor={t}> {t}</label>
              </div>
            ))}
          </Col>
        </Row>
      </Container>
    </>
  );
};
