import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function getProducts() {
    try {
      setIsLoading(true);
      setError("");

      const response = await axios.get("http://localhost:4001/products");
      setProducts(response.data.data || []);
    } catch (err) {
      setError("ไม่สามารถดึงข้อมูลสินค้าได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDeleteProduct(productId) {
    try {
      await axios.delete(`http://localhost:4001/products/${productId}`);
      // อัปเดตรายการสินค้าในหน้าให้ทันที โดยไม่ต้องยิง API ซ้ำ
      setProducts((prevProducts) =>
        prevProducts.filter((product) => product.id !== productId)
      );
    } catch (err) {
      setError("ลบสินค้าไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="App">
      <header className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </header>

      <main>
        {isLoading && (
          <p className="status-message">กำลังโหลดรายการสินค้า...</p>
        )}

        {error && <p className="status-message error">{error}</p>}

        {!isLoading && !error && products.length === 0 && (
          <p className="status-message">ยังไม่มีสินค้าให้แสดง</p>
        )}

        <section className="product-list" aria-label="Product list">
          {products.map((product) => (
            <article key={product.id} className="product">
              <div className="product-preview">
                <img
                  src={product.image}
                  alt={product.description || product.name}
                  width="350"
                  height="350"
                />
              </div>

              <div className="product-detail">
                <h2>Product name: {product.name}</h2>
                <p>Price: {product.price} Baht</p>
                <p>Product description: {product.description}</p>
              </div>

              <button
                type="button"
                className="delete-button"
                onClick={() => handleDeleteProduct(product.id)}
              >
                x
              </button>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
