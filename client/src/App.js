import logo from "./logo.svg";
import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState();
  const [name, setName] = useState();
  const [age, setAge] = useState();
  const [link, setLink] = useState();

  useEffect(() => {
    const getImageLink = async () => {
      const res = await axios.get("http://localhost:3001/image");
      setLink(res.data.link);
    };
    getImageLink();
  }, [link]);

  const submit = async () => {
    const formData = new FormData();
    formData.append("name", name);
    formData.append("age", age);
    formData.append("file", file);
    const res = await axios.post("http://localhost:3001/upload", formData);
    alert(res.data.message);
  };
  return (
    <div className="container">
      <h2>Upload File</h2>
      <div>
        <input
          type="text"
          name="name"
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
        />
        <input
          type="text"
          name="age"
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter your age"
        />
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          name="random"
        />
        <button onClick={submit}>Submit</button>
      </div>

      <div>
        <img
          src={`http://localhost:3001/${link}`}
          alt="The image you just uploaded. Reload the page after clicking submit"
        />
      </div>
    </div>
  );
}

export default App;
