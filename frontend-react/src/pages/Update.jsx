import { useState } from "react";
import axios from "axios";
import Card from "../components/Card";

export default function Update() {
  const [name, setName] = useState("");
  const [size, setSize] = useState("");
  const [change, setChange] = useState("");

  function updateStock() {
    if (!name || !size || !change) return alert("Fill all fields");

    axios
      .post("http://localhost:3001/update", {
        name,
        size,
        change: Number(change),
      })
      .then(() => alert("Updated Successfully"));
  }

  return (
    <div>
      <h2>Update Stock</h2>
      <Card>
        <div className="form">
          <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
          <input placeholder="Size" onChange={(e) => setSize(e.target.value)} />
          <input
            placeholder="+/- Count"
            type="number"
            onChange={(e) => setChange(e.target.value)}
          />
          <button onClick={updateStock}>Update</button>
        </div>
      </Card>
    </div>
  );
}
