import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../components/Card";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/list").then((res) => setData(res.data));
  }, []);

  const COLORS = ["#1976d2", "#00bfa5", "#ffb300", "#ab47bc", "#26c6da"];

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="dashboard-layout">
        <Card>
          <h3>Stock Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={data}
                dataKey="count"
                nameKey="size"
                cx="50%"
                cy="50%"
                outerRadius={90}
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3>Statistics</h3>
          <p>Total Types: {data.length}</p>
          <p>Total Count: {data.reduce((sum, item) => sum + item.count, 0)}</p>
        </Card>
      </div>
    </div>
  );
}
