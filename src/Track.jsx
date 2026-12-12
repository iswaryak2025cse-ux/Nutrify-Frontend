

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

  // Get all foods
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

  // Get current user's tracks
  const getTracks = async () => {
    try {
      if (!token) return;

      const decoded = JSON.parse(
        atob(token.split(".")[1])
      );

      const email =
        typeof decoded === "string"
          ? decoded
          : decoded.email;

      const usersResponse = await axios.get(
        `${API}/users`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const currentUser = usersResponse.data.find(
        (user) => user.email === email
      );

      if (!currentUser) return;

      const response = await axios.get(
        `${API}/mytrack/${currentUser._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTracks(response.data);
    } catch (error) {
      console.log("Track Error:", error);
    }
  };

  useEffect(() => {
    getFoods();
    getTracks();
  }, []);

  // Add food to track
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
        error.response?.data?.message ||
        "Unable to add food!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="track-page">

      <div className="track-header">
        <h1>Daily Food Tracker</h1>
        <p>Track your meals and manage your daily nutrition.</p>
      </div>

      <div className="track-card">

        <h2>Add Your Food</h2>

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
            {loading ? "Adding..." : "Add to Track"}
          </button>

        </form>

        {message && (
          <p className="track-message">{message}</p>
        )}

      </div>

      <div className="saved-tracks">

        <h2>My Daily Food Records</h2>
        <p>Your saved food tracking details</p>

        {!token ? (
          <p>Please login to view your food records.</p>
        ) : tracks.length === 0 ? (
          <p>No food records found. Start tracking!</p>
        ) : (

          <div className="track-grid">

            {tracks.map((track) => (
              <div className="track-food-card" key={track._id}>

                {track.foodId?.image && (
                  <img
                    src={track.foodId.image}
                    alt={track.foodId.name}
                  />
                )}

                <h3>
                  {track.foodId?.name || "Food"}
                </h3>

                <p>
                  <strong>Quantity:</strong> {track.quantity}
                </p>

                <p>
                  <strong>Date:</strong> {track.date}
                </p>

              </div>
            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Track;
