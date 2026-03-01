import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api"; // use your api service instead of raw axios

function AddBike() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    pricePerDay: "",
    location: "",
    image: ""
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/api/bikes", formData);

      alert("Bike added successfully 🚀");
      navigate("/dashboard");

    } catch (error) {
      console.error("Error adding bike:", error);
      alert("Error adding bike");
    }
  };

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h2>Add New Bike</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Bike Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="number"
          name="pricePerDay"
          placeholder="Price Per Day"
          value={formData.pricePerDay}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="text"
          name="image"
          placeholder="/image/ktm-duke.jpeg"
          value={formData.image}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Add Bike</button>
      </form>
    </div>
  );
}

export default AddBike;