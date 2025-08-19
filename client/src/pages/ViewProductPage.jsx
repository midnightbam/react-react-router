import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setIsError(false);
        const response = await axios.get(
          `http://localhost:4001/products/${productId}`
        );
        setProduct(response.data.data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
        setIsError(true);
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError || !product) {
    return (
      <div>
        <h1>Product not found</h1>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <div className="product-image">
          <img
            src={product.image || "https://via.placeholder.com/400x400"}
            alt={product.name}
            width="400"
            height="400"
          />
        </div>
        <div className="product-details">
          <h2>{product.name}</h2>
          <p className="price">Price: ${product.price}</p>
          <p className="description">{product.description}</p>
        </div>
      </div>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
