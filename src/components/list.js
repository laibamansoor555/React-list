import { useState } from "react";

function ItemList() {
  const [items, setItems] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Grapes" },
    { id: 4, name: "Kiwi" },
    { id: 5, name: "Orange" },
    { id: 6, name: "WaterMelon" },
    { id: 7, name: "Mango" }
  ]);

  const removeItem = (id) => {
    const updatedList = items.filter(item => item.id !== id);
    setItems(updatedList);
  };

  return (
  <div className="list-container">
    <h2>Fruit List</h2>

    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name}
          <button onClick={() => removeItem(item.id)}>❌</button>
        </li>
      ))}
    </ul>
  </div>
);
}

export default ItemList;
