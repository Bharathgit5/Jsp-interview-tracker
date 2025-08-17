import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const dummyStudents = [
  { id: 1, name: "Anil Kumar", mobile: "9876543210", interviews: 2 },
  { id: 2, name: "Sita Reddy", mobile: "9123456780", interviews: 1 },
  { id: 3, name: "Ravi Teja", mobile: "9988776655", interviews: 3 },
];

function StudentList() {
  const location = useLocation();
  const navigate = useNavigate();
  const batch = location.state?.batch;

  const [selectedStudents, setSelectedStudents] = useState([]);

  const handleCheckboxChange = (id) => {
    setSelectedStudents((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  const handleAddRequirement = () => {
    if (selectedStudents.length === 0) {
      alert("Please select at least one student.");
      return;
    }
    navigate("/add-requirement", { state: { selectedStudents } });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Batch: {batch}</h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Select</th>
            <th className="p-2">Name</th>
            <th className="p-2">Mobile</th>
            <th className="p-2">Interviews</th>
            <th className="p-2">Profile</th>
          </tr>
        </thead>
        <tbody>
          {dummyStudents.map((student) => (
            <tr key={student.id} className="text-center border-t">
              <td className="p-2">
                <input
                  type="checkbox"
                  onChange={() => handleCheckboxChange(student.id)}
                  checked={selectedStudents.includes(student.id)}
                />
              </td>
              <td className="p-2">{student.name}</td>
              <td className="p-2">{student.mobile}</td>
              <td className="p-2">{student.interviews}</td>
              <td className="p-2">
                <button
                  className="text-blue-600 underline"
                  onClick={() => navigate("/student-profile", { state: { student } })}
                >
                  View Profile
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        onClick={handleAddRequirement}
      >
        Add for Requirement
      </button>
    </div>
  );
}

export default StudentList;
