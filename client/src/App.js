import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  return (
    <div className="container">
      <h2>Upload File</h2>
      <form action={"/upload"} method="POST">
        <input type="text" name="name" />
        <input type="text" name="age" />
        <input type="file" name="random" />
        <input type="submit" />
      </form>
    </div>
  );
}

export default App;
