import { useState } from "react";
import axios from "axios";
import Card from "../components/Card";

export default function Delete() {
  const [name, setName] = useState("");
  const [size, setSize] = useState("");

  function remove() {
    if (!name || !size) return alert("Fill all fields");

    axios
      .post("http://localhost:3001/delete", { name, size })
      .then(() => alert("Deleted Successfully"));
  }

  return (
    <div>
      <h2>Delete Bearing</h2>
      <Card>
        <div className="form">
          <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
          <input placeholder="Size" onChange={(e) => setSize(e.target.value)} />
          <button onClick={remove}>Delete</button>
        </div>
      </Card>
    </div>
  );
}
