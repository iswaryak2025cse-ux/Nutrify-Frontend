
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Foods.css";

function Foods() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  async function getFoods() {
    try {
      const response = await axios.get(
       "https://testatlas-xu1.onrender.com/foods"
      );

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.foods || [];

      setFoods(data);
    } catch (error) {
      console.log("Food Error:", error);
      alert("Unable to fetch foods");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getFoods();
  }, []);

  const categories = [
    "All",
    ...new Set(foods.map((food) => food.category))
  ];

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || food.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="foods-container">

      <h1>Our Healthy Foods</h1>

      <div className="food-controls">

        <input
          type="text"
          placeholder="Search your favourite food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

      </div>

      {loading ? (
        <h3>Loading Foods...</h3>
      ) : filteredFoods.length === 0 ? (
        <h3>No Foods Found</h3>
      ) : (

        <div className="foods-grid">

          {filteredFoods.map((food) => (

            <div className="food-card" key={food._id}>

              <img
                src={food.image}
                alt={food.name}
              />

              <div className="food-info">
                <h3>{food.name}</h3>
                <p>{food.category}</p>
              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Foods;
