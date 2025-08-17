import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function AdminStudentProfile() {
  const location = useLocation();
  const navigate = useNavigate();
  const student = location.state?.student;

  
  const mockCompanyList = [
    {
      companyName: "Infosys",
      package: "4.5 LPA",
      role: "Developer",
      status: "Selected",
    },
    {
      companyName: "TCS",
      package: "3.6 LPA",
      role: "QA",
      status: "Rejected",
    },
    {
      companyName: "Wipro",
      package: "4.2 LPA",
      role: "Full Stack Intern",
      status: "Ongoing",
    },
  ];

  if (!student) {
    return (
      <div className="p-6">
        <p className="text-red-500">No student selected. Go back to list.</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 bg-gray-600 text-white px-3 py-2 rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-2">{student.name}'s Profile</h2>
      <p className="mb-4 text-gray-600">Mobile: {student.mobile}</p>

      <h3 className="text-xl font-semibold mb-2">Interview History</h3>
      <table className="w-full border text-left">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Company</th>
            <th className="p-2 border">Package</th>
            <th className="p-2 border">Role</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>
        <tbody>
          {mockCompanyList.map((entry, index) => (
            <tr key={index}>
              <td className="p-2 border">{entry.companyName}</td>
              <td className="p-2 border">{entry.package}</td>
              <td className="p-2 border">{entry.role}</td>
              <td className="p-2 border">
                <span
                  className={`px-2 py-1 rounded text-white ${
                    entry.status === "Selected"
                      ? "bg-green-600"
                      : entry.status === "Rejected"
                      ? "bg-red-600"
                      : "bg-yellow-600"
                  }`}
                >
                  {entry.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminStudentProfile;
