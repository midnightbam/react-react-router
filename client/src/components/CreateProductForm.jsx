import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateProductForm() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:4001/products", form);
    navigate("/");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input name="name" type="text" placeholder="Enter name here" onChange={handleChange} />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input name="image" type="text" placeholder="Enter image url here" onChange={handleChange} />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input name="price" type="number" placeholder="Enter price here" onChange={handleChange} />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea name="description" placeholder="Enter description here" onChange={handleChange} rows={4} cols={30} />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreateProductForm;

