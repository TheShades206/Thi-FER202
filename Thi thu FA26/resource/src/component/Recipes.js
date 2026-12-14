import React, { useContext, useState } from "react";
import { Accordion, Button, Col, Container, Form, Row } from "react-bootstrap";
import { BoxProvider } from "../context/ContextProvider";

function Recipes() {
  const { listRecipes } = useContext(BoxProvider);

  const tagList = [...new Set(listRecipes.flatMap((r) => r.tags))];
  const cuisineList = [...new Set(listRecipes.flatMap((r) => r.cuisine))];
  const mealList  = [...new Set(listRecipes.flatMap((r) => r.mealType))];
  const [nameFilter, setNameFilter] = useState("");
  const [selectTag, setSelectTag] = useState([]);
  const [selectCuisine, setSelectCuisine] = useState([]);
  const [selectMeal, setSelectMeal] = useState([]);
  const listRecipesFinal = listRecipes
    .filter((recipe) => {
      //logic phu hop cho checkbox 

      //tag va meal o duoi dang mang nen dung some
      const checkTag =
        selectTag.length === 0 ||
        recipe.tags.some((tag) => selectTag.includes(tag));

        const checkMeal =
          selectMeal.length === 0 ||
          recipe.mealType.some((m) => selectMeal.includes(m));

      //cuisine o duoi dang chuoi (String, chỉ co 1 phan tu) 
      const checkCuisine =
        selectCuisine.length === 0 ||
        selectCuisine.includes(recipe.cuisine);

      const checkName =
        nameFilter.toLowerCase() === "" ||
        recipe.name.toLowerCase().startsWith(nameFilter.toLowerCase());

      return checkTag && checkName && checkCuisine && checkMeal;
    })
    .sort((a, b) => b.rating - a.rating); // loc theo rating giam dan

  //logic cho phan checkbox
  const handleCheckBox = (value, list, setList) => {
    if (list.includes(value)) {
      setList(list.filter((x) => x !== value));
    } else {
      setList([...list, value]);
    }
  };
  return (
    <>
      <h1 style={{ textAlign: "center" }}>RECIPES FORUM</h1>
      <Container fluid>
        <Row>
          {/* Tags */}
          <Col md={3}>
            <h3>Tags</h3>
            {tagList.map((item) => (
              <Form.Check
                key={item}
                type="checkbox"
                label={item}
                checked={selectTag.includes(item)}
                onChange={() => handleCheckBox(item, selectTag, setSelectTag)}
              ></Form.Check>
            ))}
          </Col>
          {/* Noi dung kem tim kiem */}
          <Col md={6} className="mt-3">
            <Form>
              <Form.Control
                type="text"
                placeholder="Enter the recipe to search..."
                value={nameFilter}
                onChange={(e) => setNameFilter(e.target.value)}
              ></Form.Control>
            </Form>
            <Button variant="primary" style={{ float: "right" }}>
              Create Recipes
            </Button>
            <Accordion className="mb-3">
              {listRecipesFinal.map((recipe) => (
                // String(recipe.id) giup moi mon an nhan duoc eventKey rieng de mo tung cai mot
                // chu khong extend dong loat 
                <Accordion.Item key={recipe.id} eventKey={String(recipe.id)}>
                  {/* phan xem khi chua mo  */}
                  <Accordion.Header>
                    <strong>{recipe.name}</strong>- Rating: {recipe.rating}
                  </Accordion.Header>
                  {/* phan chi nhin thay khi mo  */}
                  <Accordion.Body>
                    <Row>
                      <Col md={5}>
                        <p>
                          <strong>
                            Prepare Time: {recipe.prepTimeMinutes}
                          </strong>
                        </p>
                        <p>
                          <strong>Difficulty : {recipe.difficulty}</strong>
                        </p>
                        <p>
                          <strong>Tags: {recipe.tags?.join("; ")}</strong>
                        </p>
                      </Col>
                      <Col md={4}>
                        <p>
                          <strong>Cook time: {recipe.cookTimeMinutes}</strong>
                        </p>
                        <p>
                          <strong>cuisine: {recipe.cuisine}</strong>
                        </p>
                        <p>
                          <strong>
                            Meal types: {recipe.mealType?.join("; ")}
                          </strong>
                        </p>
                      </Col>
                      {/* hinh anh cot thu 3   */}
                      <Col md={3}>
                        <img
                          src={`/images/${recipe.image}`}
                          alt="recipe.name"
                          style={{ width: "100%", height: "auto" }}
                        />
                      </Col>
                    </Row>
                    <Row>
                      {/* dau cham hoi de kiem tra neu trong database do co rong khong  */}
                      <h5>Ingredients</h5>
                      <ul>
                        {recipe.ingredients?.map((i, index) => (
                          <li key={index}>{i}</li>
                        ))}
                      </ul>
                      <h5>Introduction</h5>
                      <ul>
                        {recipe.instructions?.map((i, index) => (
                          <li key={index}>{i}</li>
                        ))}
                      </ul>
                    </Row>
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </Col>
          {/* Cuisine , Meal type  */}
          <Col md={3}>
            <h3>Cuisine</h3>
            {cuisineList.map((item) => (
              <Form.Check
                key={item}
                type="checkbox"
                label={item}
                checked={selectCuisine.includes(item)}
                onChange={() => handleCheckBox(item, selectCuisine, setSelectCuisine)}
              ></Form.Check>
            ))}
            <h3>Meal Type</h3>
            {mealList.map((item) => (
              <Form.Check
                key={item}
                type="checkbox"
                label={item}
                checked={selectMeal.includes(item)}
                onChange={() => handleCheckBox(item, selectMeal, setSelectMeal)}
              ></Form.Check>
            ))}
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Recipes;
