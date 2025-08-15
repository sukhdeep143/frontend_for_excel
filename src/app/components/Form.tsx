"use client";

import { useState } from "react";

interface Post {
  _id: string;
  name: string;
  age: number;
  __v: number;
}

export default function Form() {
  const [message, setMessage] = useState("");
  const [age, setAge] = useState("");
  const [name, setName] = useState("");
  const [show, setShow] = useState<Post[]>([]);

  const fetchData = async () => {
    const res = await fetch("http://localhost:5000/api/formData");
    const data = await res.json();
    setShow(data.post); // data.post matches Post[]
  };


  const HandelEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, age }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Data is added to backend!!!");
        setAge("");
        setName("");
        setTimeout(() => {
          setMessage("");
        }, 1000);
      } else {
        setMessage(
          "Something is wrong check the code brother!!!!" + data.message
        );
      }
    } catch (error) {
      console.error(
        setMessage("This is the problom bro kill the problom!!@"),
        error
      );
    }
  };

  return (
    <div>
      <h1>This is simple name and age form</h1>
      <form action="submit" onSubmit={HandelEvent}>
        <div>
          <label> Name: </label>
          <input
            type="text"
            placeholder="Enter Your name: "
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label> Age: </label>
          <input
            type="text"
            value={age}
            placeholder="Enter your age: "
            onChange={(e) => setAge(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="p-5 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
        >
          Submit the data
        </button>
      </form>
      <div>
        <p>{message}</p>
      </div>
      <div>
        <button
          onClick={fetchData}
          className="p-5 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-300"
        >
          Get Form data
        </button>
          <ul>
             {show.map((item) => (
        <div key={item._id}>
          <h3>{item.name}</h3>
          <p>{item.age}</p>
        </div>
      ))}
          </ul>
      </div>
    </div>
  );
}
