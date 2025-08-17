import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BatchSelect() {
  const [selectedBatch, setSelectedBatch] = useState("");
  const navigate = useNavigate();

  const handleNext = () => {
    if (!selectedBatch) {
      alert("Please select a batch");
      return;
    }


    navigate("/student-list", { state: { batch: selectedBatch } });
  };

  const batchOptions = [
    "100 Days Batch",
    "FSDI",
    "Java With React",
    "MERN Batch",
    "DevOps Bootcamp",
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4 text-center">Select a Batch</h2>

        <select
          className="w-full px-4 py-2 border rounded mb-4"
          value={selectedBatch}
          onChange={(e) => setSelectedBatch(e.target.value)}
        >
          <option value="">-- Select Batch --</option>
          {batchOptions.map((batch) => (
            <option key={batch} value={batch}>
              {batch}
            </option>
          ))}
        </select>

        <button
          onClick={handleNext}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default BatchSelect;
