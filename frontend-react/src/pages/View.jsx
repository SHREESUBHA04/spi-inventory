import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../components/Card";

export default function View() {
  const [data, setData] = useState([]);

  function load() {
    axios.get("http://localhost:3001/list").then((res) => setData(res.data));
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h2>All Bearings</h2>
      <Card>
        <button onClick={load}>Refresh</button>

        <table>
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name</th>
              <th>Size</th>
              <th>Count</th>
              <th>Updated At</th>
            </tr>
          </thead>
          <tbody>
            {data.map((b, i) => (
              <tr key={i}>
                <td>{b.serial_no}</td>
                <td>{b.name}</td>
                <td>{b.size}</td>
                <td>{b.count}</td>
                <td>{b.updated_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
