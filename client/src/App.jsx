import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
const [products, setProducts] = useState([]);
 async function getdata() {
  const response = await axios.get("http://localhost:4001/products");
  console.log(response.data.data);
  setProducts(response.data.data);
 }
 async function deletedata(id) {
  const response = await axios.delete(`http://localhost:4001/products/${id}`);
  setProducts(products.filter((product) => product.id !== id));
 }
 
  useEffect(() => {
    getdata();
  }, []);

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      {products.map((product) => (
        <div className="product-list" key={product.id}>
        <div className="product">
          <div className="product-preview">
            <img
              src={product.image}
              alt="some product"
              width="350"
              height="350"
            />
          </div>
          <div className="product-detail">
            <h1>Product name: {product.name}</h1>
            <h2>Product price: {product.price} Baht</h2>
            <p>Product description: {product.description}</p>
          </div>

          <button className="delete-button" onClick={() => deletedata(product.id)}>x</button>
        </div>
      </div>
      ))}
      
    </div>
  );
}

export default App;
