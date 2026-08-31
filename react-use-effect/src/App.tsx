import type { FC } from "react";
import { useState, useEffect } from "react";
import "./App.css";

const App: FC = () => {
  const [data, setData] = useState([]);
  const [id, setId] = useState<number>(1);
  const [pro, setPro] = useState({});

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((item) => setData(item.products));
  }, []);

  useEffect(() => {
    fetch(`https://dummyjson.com/product/${id}`)
      .then((res) => res.json())
      .then((item) => setPro(item));
  }, [id]);

  return (
    <div className="container">
      <h1>🔥 PRODUCT API 🔥</h1>

      <button className="id-button" onClick={() => setId(id + 1)}>
        ID : {id} <span>{pro.title}</span>
      </button>

      <div className="product-list">
        {data.map((i) => (
          <div className="product-card">
            <img src={i.thumbnail} alt={i.title} />

            <div className="product-info">
              <p>{i.title}</p>
              <span>PRODUCT ID : {i.id}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;