import axios from "axios";
import { Link, useEffect, useState } from "react";
import "./App.css";
function App() {
  const [form, setForm] = useState({ name: "", dob: "", marks: "" });
  const [data, setData] = useState([]);
  const [isEditing, setEdit] = useState(null);

  const [search, setSearch] = useState("");
  useEffect(() => {
    fetchAll();
  }, []);

  const find = async () => {
    const res = await axios.get(
      "http://localhost:8081/api/students/search?name=" + search
    );
    setData(res.data);
  };
  const fetchAll = async () => {
    const res = await axios.get("http://localhost:8081/api/students");
    setData(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEditing)
      await axios.post("http://localhost:8081/api/students", form);
    else
      await axios.put("http://localhost:8081/api/students/" + isEditing, form);
    fetchAll();
    setForm({ name: "", dob: "", marks: "" });
    setEdit(null);
  };

  const handleEdit = (s) => {
    setForm(s);
    setEdit(s.id);
  };

  const handleDelete = async (id) => {
    await axios.delete("http://localhost:8081/api/students/" + id);
    fetchAll();
  };
  return (
    <>
      <h1>Student Management System</h1>
      <Link to="/service">Service</Link>
      <Link to="/home">Home</Link>
      <form onSubmit={handleSubmit}>
        <br></br>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={(e) => handleChange(e)}
        ></input>
        <br></br>

        <label htmlFor="dob">DOB</label>
        <input
          type="date"
          name="dob"
          value={form.dob}
          onChange={(e) => handleChange(e)}
        ></input>
        <br></br>

        <label htmlFor="dob">Marks</label>
        <input
          type="number"
          name="marks"
          value={form.marks}
          onChange={(e) => handleChange(e)}
        ></input>
        <br></br>

        <button type="submit">{isEditing ? "Update" : "Submit"}</button>
      </form>
      <div>
        <h3>Search</h3>
        <input
          type="text"
          name="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        ></input>
        <br></br>

        <button onClick={find}>Submit</button>
      </div>
      <div>
        {data.map((s) => {
          return (
            <div className="con" key={s.id}>
              <span>{s.id}</span>
              <span>{s.name}</span>
              <span>{s.dob}</span>
              <span>{s.marks}</span>

              <button onClick={() => handleEdit(s)}>Edit</button>
              <button onClick={() => handleDelete(s.id)}>Delete</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
