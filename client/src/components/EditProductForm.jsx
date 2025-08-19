import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditProductForm() {
  const { productId } = useParams();
  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:4001/products/${productId}`).then((res) => {
      setForm(res.data.data);
    });
  }, [productId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:4001/products/${productId}`, form);
    navigate("/");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input name="name" type="text" value={form.name} onChange={handleChange} />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input name="image" type="text" value={form.image} onChange={handleChange} />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input name="price" type="number" value={form.price} onChange={handleChange} />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows={4} cols={30} />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;
