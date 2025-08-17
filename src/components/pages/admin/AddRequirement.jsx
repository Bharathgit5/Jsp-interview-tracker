import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function AddRequirement() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedStudents = location.state?.selectedStudents || [];

  const [formData, setFormData] = useState({
    companyName: "",
    package: "",
    skills: "",
    location: "",
    bond: "",
    date: "", 
    time:""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.companyName ||
      !formData.package ||
      !formData.skills ||
      !formData.location ||
      !formData.date ||
      !formData.time
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    
    const existingRequirements =
      JSON.parse(localStorage.getItem("requirements")) || [];
      localStorage.setItem("requirements", JSON.stringify([]));


    
    const newRequirement = {
      ...formData,
      id: Date.now(), 
      students: selectedStudents,
    };

   
    localStorage.setItem(
      "requirements",
      JSON.stringify([...existingRequirements, newRequirement])
    );

    alert("Requirement submitted and sent to students via WhatsApp!");
    navigate("/student-list"); 
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Add Requirement</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          value={formData.companyName}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="package"
          placeholder="Package (e.g., 5 LPA)"
          value={formData.package}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="skills"
          placeholder="Skills Required"
          value={formData.skills}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="bond"
          placeholder="Bond"
          value={formData.bond}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="time"
          placeholder="Interview Time"
          value={formData.time}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Submit & Notify Students
        </button>
      </form>
    </div>
  );
}

export default AddRequirement;
