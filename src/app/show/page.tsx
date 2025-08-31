"use client"
import { useEffect, useState } from "react";

export default function DataPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/excel/data")
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  const handleDownload = () => {
    window.open("http://localhost:5000/excel/download", "_blank");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Stored Data</h1>
      <table className="border mt-4">
        <thead>
          <tr>
            {data.length > 0 &&
              Object.keys(data[0]).map((key) => (
                <th key={key} className="border p-2">{key}</th>
              ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {Object.values(row).map((val, j) => (
                <td key={j} className="border p-2">{val}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={handleDownload} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
        Download Excel
      </button>
    </div>
  );
}
