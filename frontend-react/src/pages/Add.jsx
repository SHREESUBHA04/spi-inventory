import { useState } from "react";
import axios from "axios";
import Card from "../components/Card";

export default function Add() {
  const [name, setName] = useState("");
  const [size, setSize] = useState("");
  const [count, setCount] = useState("");

  function add() {
    if (!name || !size || !count) return alert("Fill all fields");

    axios
      .post("http://localhost:3001/add", {
        name,
        size,
        count: Number(count),
      })
      .then(() => alert("Added Successfully"));
  }

  return (
    <div>
      <h2>Add Bearing</h2>
      <Card>
        <div className="form">
          <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
          <input placeholder="Size" onChange={(e) => setSize(e.target.value)} />
          <input
            placeholder="Count"
            type="number"
            onChange={(e) => setCount(e.target.value)}
          />
          <button onClick={add}>Add</button>
        </div>
      </Card>
    </div>
  );
}
