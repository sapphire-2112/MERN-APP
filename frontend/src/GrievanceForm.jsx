import { useState } from "react";
import API from "./api";

function GrievanceForm() {
  const [form, setForm] = useState({
    title: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await API.post("/api/grievances", form);
      alert("Grievance submitted");
    } catch (err) {
      console.error(err);
      alert("Error submitting grievance");
    }
  };

  return (
    <div>
      <h2>Submit Grievance</h2>

      <input
        name="title"
        placeholder="Title"
        onChange={handleChange}
      />
      <br />

      <textarea
        name="description"
        placeholder="Description"
        onChange={handleChange}
      />
      <br />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default GrievanceForm;