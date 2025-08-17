import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function WriteExperience() {
  const [form, setForm] = useState({
    companyName: "",
    rounds: "",
    pattern: "",
    questions: "",
    status: "",
  });

  const navigate = useNavigate();
  const location = useLocation();
  const selectedCompany = location.state?.companyName || "";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const stored = JSON.parse(localStorage.getItem("experiences")) || [];
    const newExp = {
      id: Date.now(),
      ...form,
      companyName: form.companyName || selectedCompany,
      date: new Date().toLocaleDateString(),
    };
    stored.push(newExp);
    localStorage.setItem("experiences", JSON.stringify(stored));

    navigate("/student/dashboard");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Write Interview Experience</h2>

      <input
        type="text"
        name="companyName"
        placeholder="Company Name"
        value={form.companyName || selectedCompany}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      />

      <input
        type="text"
        name="rounds"
        placeholder="Number of Rounds"
        value={form.rounds}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      />

      <textarea
        name="pattern"
        placeholder="Exam Pattern"
        value={form.pattern}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      />

      <textarea
        name="questions"
        placeholder="Questions Asked"
        value={form.questions}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      />

      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      >
        <option value="">Select Status</option>
        <option value="Selected">Selected</option>
        <option value="Rejected">Rejected</option>
        <option value="Ongoing">Ongoing</option>
      </select>

      <button
        onClick={handleSubmit}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Submit
      </button>
    </div>
  );
}

export default WriteExperience;
