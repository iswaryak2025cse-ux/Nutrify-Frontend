


import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Track.css";

const API = "https://testatlas-xu1.onrender.com";

function Track() {
  const [foods, setFoods] = useState([]);
  const [tracks, setTracks] = useState([]);
  const [foodId, setFoodId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const getFoods = async () => {
    try {
      const response = await axios.get(`${API}/foods`);
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.foods || [];

      setFoods(data);
    } catch (error) {
      console.log("Food Error:", error);
    }
  };

  const getTracks = async () => {
    try {
      if (!token) return;

      const decoded = JSON.parse(atob(token.split(".")[1]));
      const email =
        typeof decoded === "string" ? decoded : decoded.email;

      const usersResponse = await axios.get(`${API}/users`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const currentUser = usersResponse.data.find(
        (user) => user.email === email
      );

      if (!currentUser) return;

      const response = await axios.get(
        `${API}/mytrack/${currentUser._id}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setTracks(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.log("Track Error:", error);
    }
  };

  useEffect(() => {
    getFoods();
    getTracks();
  }, []);

  const addTrack = async (e) => {
    e.preventDefault();

    if (!token) {
      setMessage("Please login first!");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        `${API}/addfoodTrack`,
        {
          foodId,
          quantity: Number(quantity),
          date
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(
        response.data.message || "Food added successfully!"
      );

      setFoodId("");
      setQuantity("");

      await getTracks();
    } catch (error) {
      console.log(error.response?.data || error);
      setMessage(
        error.response?.data?.message || "Unable to add food!"
      );
    } finally {
      setLoading(false);
    }
  };

  const totalCalories = tracks.reduce((total, track) => {
    return total +
      (Number(track.foodId?.calories || 0) *
      Number(track.quantity || 0));
  }, 0);

  return (
    <div className="track-page">

      <section className="track-hero">
        <div>
          <span className="track-tag">YOUR HEALTH JOURNEY</span>
          <h1>Daily Food <span>Tracker</span></h1>
          <p>Build healthy habits. Track your meals. Stay consistent.</p>
        </div>

        <div className="track-hero-icon">🥗</div>
      </section>

      <section className="track-stats">
        <div className="track-stat-card">
          <span>🥑</span>
          <p>Foods Tracked</p>
          <h2>{tracks.length}</h2>
        </div>

        <div className="track-stat-card">
          <span>🔥</span>
          <p>Estimated Calories</p>
          <h2>{totalCalories}</h2>
        </div>

        <div className="track-stat-card">
          <span>📅</span>
          <p>Tracking Date</p>
          <h2>{date}</h2>
        </div>
      </section>

      <section className="track-content">

        <div className="track-card">
          <div className="track-card-heading">
            <span>01 / FOOD ENTRY</span>
            <h2>Add Your Food</h2>
            <p>Enter your meal details below.</p>
          </div>

          <form onSubmit={addTrack}>

            <label>Select Food</label>
            <select
              value={foodId}
              onChange={(e) => setFoodId(e.target.value)}
              required
            >
              <option value="">Choose your food</option>
              {foods.map((food) => (
                <option key={food._id} value={food._id}>
                  {food.name}
                </option>
              ))}
            </select>

            <label>Quantity</label>
            <input
              type="number"
              min="1"
              placeholder="Enter quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />

            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Adding..." : "+ Add to Track"}
            </button>
          </form>

          {message && (
            <p className="track-message">{message}</p>
          )}
        </div>

        <div className="track-records">
          <div className="track-record-heading">
            <span>02 / YOUR ACTIVITY</span>
            <h2>My Daily Food Records</h2>
            <p>Your saved food tracking details.</p>
          </div>

          {!token ? (
            <p className="track-empty">Please login to view your food records.</p>
          ) : tracks.length === 0 ? (
            <p className="track-empty">No food records found. Start tracking!</p>
          ) : (
            <div className="track-grid">
              {tracks.map((track) => (
                <div className="track-food-card" key={track._id}>
                  <img
                    src={
                      track.foodId?.image ||
                      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=500"
                    }
                    alt={track.foodId?.name || "Food"}
                  />

                  <div className="track-food-info">
                    <h3>{track.foodId?.name || "Food"}</h3>
                    <p>Quantity: {track.quantity}</p>
                    <p>Date: {track.date}</p>
                    <span>
                      {Number(track.foodId?.calories || 0) *
                        Number(track.quantity || 0)} kcal
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </section>
    </div>
  );
}

export default Track;
