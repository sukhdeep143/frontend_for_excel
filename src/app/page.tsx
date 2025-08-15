"use client";

import { useState, useEffect } from "react";
// import Post from "./components/Post";
// import Commit from "./components/Commit";
import Form from "./components/Form";


export default function Home() {
  const [data, setData] = useState('');
  





  // Fetch home message
  useEffect(() => {
    fetch("http://localhost:5000/" )
      .then((res) => res.json())
      .then((data) => setData(data.message))
      .catch((error) => console.log("Home fetch error:", error));
  }, []);

  return (

    <div>
      <h1>--- This is the Home page ---</h1>
      <h2>{data}</h2>
      {/* <Post/>
      <Commit/> */}
      <Form/>
    </div>
  );
}
