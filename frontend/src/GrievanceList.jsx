import { useEffect, useState } from "react";
import API from "./api";

function GrievanceList() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const res = await API.get("/api/grievances");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h2>All Grievances</h2>

      {data.map((g) => (
        <div key={g._id}>
          <h4>{g.title}</h4>
          <p>{g.description}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default GrievanceList;