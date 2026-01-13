import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";


function App() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    GetData();
  }, []);

  async function GetData() {
    try {
      let response = await axios.get("http://localhost:4001/products");
      setProducts(response.data.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  }

  async function deleteProduct(id) {
    try {
      await axios.delete(`http://localhost:4001/products/${id}`);
      GetData();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  }

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {products.map((item) => (
          <div className="product" key={item.id}>
            <div className="product-preview">
              <img
                src={item.image}
                alt={item.name}
                width="350"
                height="350"
              />
            </div>
            <div className="product-detail">
              <h1>{item.name}</h1>
              <h2>{item.price} Baht</h2>
              <p>{item.description}</p>
            </div>
            <button
              className="delete-button"
              onClick={() => deleteProduct(item.id)}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
