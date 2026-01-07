import React, { useState } from "react";
import "./OrderForm.css";

export default function OrderForm({ product, onClose }) {
  const [formData, setFormData] = useState({ name: "", address: "", pincode: "", location: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const fetchLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setFormData(prev => ({ ...prev, location: `Lat: ${pos.coords.latitude.toFixed(4)}, Lng: ${pos.coords.longitude.toFixed(4)}` })),
        () => alert("❌ Unable to fetch location.")
      );
    } else alert("❌ Geolocation not supported.");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`✅ Order placed for ${product?.name || "product"}!\nName: ${formData.name}\nAddress: ${formData.address}\nPincode: ${formData.pincode}\nLocation: ${formData.location}`);
    onClose();
  };

  return (
    <div className="order-form-overlay">
      <div className="order-form-container">
        <h2>Order Now</h2>
        <p>Product: <b>{product?.name}</b> (₹{product?.price})</p>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
          <textarea name="address" placeholder="Full Address" value={formData.address} onChange={handleChange} required></textarea>
          <input type="text" name="pincode" placeholder="Pincode" value={formData.pincode} onChange={handleChange} required />
          <div className="location-row">
            <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
            <button type="button" onClick={fetchLocation} className="location-btn">📍 Get Location</button>
          </div>
          <div className="form-actions">
            <button type="submit" className="primary-btn">Place Order</button>
            <button type="button" onClick={onClose} className="secondary-btn">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
