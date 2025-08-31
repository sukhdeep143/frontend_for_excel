"use client"
import { useState } from "react";

export default function Excel() {
  const [formData, setFormData] = useState({
    Roll_no: "",
    Registration_no: "",
    Batch_Code: "",
    Candidate_Name: "",
    Mother_Name: "",
    Father_Name: "",
    DOB: "",
    Institude_Training_Partner: "",
    Training_Parner: "",
    Practical_1: "",
    Internal_Assessment: "",
    Project: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/excel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        alert("User saved successfully!");
        setFormData({
          Roll_no: "",
          Registration_no: "",
          Batch_Code: "",
          Candidate_Name: "",
          Mother_Name: "",
          Father_Name: "",
          DOB: "",
          Institude_Training_Partner: "",
          Training_Parner: "",
          Practical_1: "",
          Internal_Assessment: "",
          Project: ""
        });
      } else {
        alert("Error saving user!");
      }
    } catch (error) {
      console.error(error);
      alert("Server error!");
    }
  };

  return (
    <main className="p-10 flex justify-center items-center min-h-screen bg-gray-900">
      <form
        onSubmit={handleSubmit}
        className="bg-white text-black p-10 rounded-2xl shadow-2xl w-[500px] space-y-5"
      >
        <h1 className="text-2xl font-bold text-center mb-5 text-black">
          User Form
        </h1>

        {Object.keys(formData).map((field) => (
          <label key={field} className="block">
            {field.replaceAll("_", " ")}
            <input
              type={field === "DOB" ? "date" : "text"}
              name={field}
              value={formData[field as keyof typeof formData]}
              onChange={handleChange}
              className="w-full p-2 border rounded text-black"
              required
            />
          </label>
        ))}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
    </main>
  );
}
