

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
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getFoods();
  }, []);

  const categories = [
    "All",
    ...new Set(foods.map((food) => food.category).filter(Boolean))
  ];

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || food.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="foods-page">

      <section className="foods-hero">
        <div className="foods-hero-content">
          <span className="foods-tag">NUTRIFY HEALTHY LIVING</span>

          <h1>
            Eat Healthy.
            <br />
            <span>Live Better.</span>
          </h1>

          <p>
            Discover nutritious foods and make every meal
            a step towards a healthier lifestyle.
          </p>

          <div className="foods-count">
            <strong>{foods.length}+</strong>
            <span>Healthy Foods</span>
          </div>
        </div>

        <div className="foods-hero-image">
          <img
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900"
            alt="Healthy food bowl"
          />
        </div>
      </section>

      <section className="foods-section">

        <div className="foods-heading">
          <div>
            <span className="foods-tag">FRESH & HEALTHY</span>
            <h2>Explore Our Foods</h2>
            <p>Find the right food for your healthy lifestyle.</p>
          </div>
        </div>

        <div className="food-controls">

          <div className="food-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search your favourite food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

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
          <div className="foods-message">Loading healthy foods...</div>
        ) : filteredFoods.length === 0 ? (
          <div className="foods-message">
            <h3>No Foods Found</h3>
            <p>Try another food name or category.</p>
          </div>
        ) : (

          <div className="foods-grid">

            {filteredFoods.map((food) => (

              <div className="food-card" key={food._id}>

                <div className="food-image">
                  <img
                    src={food.image || "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600"}
                    alt={food.name}
                  />
                  <span className="food-category">
                    {food.category || "Healthy"}
                  </span>
                </div>

                <div className="food-info">
                  <h3>{food.name}</h3>

                  <p className="food-serving">
                    {food.servingSize || "Healthy choice"}
                  </p>

                  <div className="food-nutrition">
                    <div>
                      <strong>{food.calories ?? "--"}</strong>
                      <span>Calories</span>
                    </div>

                    <div>
                      <strong>{food.protein ?? "--"}g</strong>
                      <span>Protein</span>
                    </div>

                    <div>
                      <strong>{food.carbs ?? "--"}g</strong>
                      <span>Carbs</span>
                    </div>
                  </div>
                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default Foods;
