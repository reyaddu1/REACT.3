import { useEffect, useState } from "react";
const Posts = () => {
  const [items, setItems] = useState([]);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=6")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch(() => console.log("Somting went Wrong"));
  }, []);
  return (
    <div>
      <h1>Posts</h1>
      {items.map((i) => (
        <div key={i.id} className="card">
          <p>{i.title}</p>
        </div>
      ))}
    </div>
  );
};
export default Posts;
