import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [bikes, setBikes] = useState([]);
  const navigate = useNavigate();

  // Fetch bikes
  const fetchBikes = async () => {
    try {
      const res = await api.get("/api/bikes");
      setBikes(res.data);
    } catch (error) {
      console.error("Error fetching bikes", error);
    }
  };

  useEffect(() => {
    fetchBikes();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleBook = async (bikeId) => {
    try {
      await api.put(`/api/bikes/${bikeId}/book`);
      fetchBikes(); // refresh list
    } catch (error) {
      console.error("Error booking bike", error);
    }
  };

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h1>RideOn Dashboard 🚀</h1>

      <button onClick={handleLogout}>Logout</button>
      <button
        style={{ marginLeft: "10px" }}
        onClick={() => navigate("/add-bike")}
      >
        Add New Bike
      </button>

      <h2 style={{ marginTop: "40px" }}>Available Bikes</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {bikes.length === 0 ? (
          <p>No bikes available</p>
        ) : (
          bikes.map((bike) => (
            <div
              key={bike._id}
              style={{
                border: "1px solid gray",
                padding: "15px",
                width: "220px",
                borderRadius: "10px",
                backgroundColor: "#1e1e1e"
              }}
            >
              {/* IMAGE */}
              {bike.image && (
                <img
                  src={bike.image}
                  alt={bike.name}
                  style={{
                    width: "100%",
                    height: "140px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "10px"
                  }}
                />
              )}

              <h3>{bike.name}</h3>
              <p>₹{bike.pricePerDay} / day</p>
              <p>Location: {bike.location}</p>
              <p>
                Status: {bike.available ? "Available ✅" : "Booked ❌"}
              </p>

              {/* BOOK OR CANCEL BUTTON */}
              {bike.available ? (
                <button
                  style={{
                    marginTop: "10px",
                    padding: "5px 10px",
                    cursor: "pointer"
                  }}
                  onClick={() => handleBook(bike._id)}
                >
                  Book Now
                </button>
              ) : (
                <button
                  style={{
                    marginTop: "10px",
                    padding: "5px 10px",
                    cursor: "pointer",
                    backgroundColor: "red",
                    color: "white"
                  }}
                  onClick={async () => {
                    try {
                      await api.put(`/api/bikes/${bike._id}/cancel`);
                      fetchBikes();
                    } catch (error) {
                      console.error("Error cancelling booking", error);
                    }
                  }}
                >
                  Cancel Booking
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;