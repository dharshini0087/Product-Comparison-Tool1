import React, { useEffect, useState } from "react";
import axios from "axios";
import ComparisonTable from "../components/ComparisonTable";
import { useNavigate } from "react-router-dom";
import "../styles/ComparisonPage.css";

const ComparisonPage = () => {
  const [products, setProducts] = useState([]);
  const [productInput, setProductInput] = useState({
    name: "",
    price: "",
    imageUrl: "",
    features: "",
    qualityScore: "",
    security: { encryption: "", privacySettings: "", locks: "" },
    performance: { speed: "", operatingTime: "" },
    durability: { lifespan: "", warranty: "" },
  });

  const navigate = useNavigate();

  // ✅ Fetch products from MongoDB when page loads (No authentication required)
  const fetchProducts = () => {
    axios.get("http://localhost:5000/api/products")
      .then((response) => setProducts(response.data))
      .catch((error) => console.error("Error fetching products:", error));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name.includes(".")) {
      const [parent, child] = name.split(".");
      setProductInput({
        ...productInput,
        [parent]: {
          ...productInput[parent],
          [child]: value,
        },
      });
    } else {
      setProductInput({ ...productInput, [name]: value });
    }
  };

  // ✅ Send product data to backend and store in MongoDB (No authentication required)
  const handleAddProduct = async () => {
    const newProduct = {
      name: productInput.name.trim(),
      price: parseFloat(productInput.price) || 0,
      imageUrl: productInput.imageUrl || "https://via.placeholder.com/150",
      features: productInput.features.split(",").map((feature) => feature.trim()),
      qualityScore: parseInt(productInput.qualityScore, 10) || 0,
      security: productInput.security,
      performance: productInput.performance,
      durability: productInput.durability,
    };

    axios.post("http://localhost:5000/api/products", newProduct)
      .then(() => {
        alert("Product added successfully!");

        // ✅ Refetch products after adding
        fetchProducts();

        // ✅ Reset input fields
        setProductInput({
          name: "",
          price: "",
          imageUrl: "",
          features: "",
          qualityScore: "",
          security: { encryption: "", privacySettings: "", locks: "" },
          performance: { speed: "", operatingTime: "" },
          durability: { lifespan: "", warranty: "" },
        });
      })
      .catch((error) => {
        console.error("Error adding product:", error);
        alert("Failed to add product. Please try again.");
      });
  };

  // ✅ Correctly passes products to ComparisonVisualPage
  const handleCompare = () => {
    navigate("/compareVisual", { state: { products } });
  };

  return (
    <div className="comparison-page">
      <h1>Product Comparison</h1>

      <div className="product-input-form">
        <input type="text" name="name" placeholder="Product Name" value={productInput.name} onChange={handleInputChange} />
        <input type="number" name="price" placeholder="Product Price" value={productInput.price} onChange={handleInputChange} />
        <input type="text" name="imageUrl" placeholder="Image URL (Optional)" value={productInput.imageUrl} onChange={handleInputChange} />
        <input type="text" name="features" placeholder="Features (comma-separated)" value={productInput.features} onChange={handleInputChange} />
        <input type="number" name="qualityScore" placeholder="Quality Score (1-100)" value={productInput.qualityScore} onChange={handleInputChange} />

        <h3>Security</h3>
        <input type="text" name="security.encryption" placeholder="Data Encryption (Yes/No)" value={productInput.security.encryption} onChange={handleInputChange} />
        <input type="text" name="security.privacySettings" placeholder="Privacy Settings (Yes/No)" value={productInput.security.privacySettings} onChange={handleInputChange} />
        <input type="text" name="security.locks" placeholder="Locks (Yes/No)" value={productInput.security.locks} onChange={handleInputChange} />

        <h3>Performance</h3>
        <input type="text" name="performance.speed" placeholder="Processing Speed (GHz)" value={productInput.performance.speed} onChange={handleInputChange} />
        <input type="text" name="performance.operatingTime" placeholder="Operating Time (Hours)" value={productInput.performance.operatingTime} onChange={handleInputChange} />

        <h3>Durability</h3>
        <input type="text" name="durability.lifespan" placeholder="Lifespan (Years)" value={productInput.durability.lifespan} onChange={handleInputChange} />
        <input type="text" name="durability.warranty" placeholder="Warranty (Years)" value={productInput.durability.warranty} onChange={handleInputChange} />

        <button onClick={handleAddProduct}>Add Product</button>
      </div>

      <ComparisonTable products={products} />

      {products.length > 1 && (
        <button className="compare-button" onClick={handleCompare}>
          Compare Products
        </button>
      )}
    </div>
  );
};

export default ComparisonPage;
