import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [requirements, setRequirements] = useState([]);
  const [today] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("requirements")) || [];
    setRequirements(stored);
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Available Job Requirements</h2>

      {requirements.length === 0 ? (
        <p>No job requirements yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {requirements.map((req) => {
        
            const canWriteExperience =
              req.date && new Date(req.date) <= today;

            return (
              <div
                key={req.id}
                className="border p-4 rounded shadow hover:shadow-md"
              >
                <h3 className="font-bold text-lg">{req.companyName}</h3>
                <p>Package: {req.package}</p>
                <p>Skills: {req.skills}</p>
                <p>Location: {req.location}</p>
                <p>Bond: {req.bond || "None"}</p>
                <p>
                  Interview Date:{" "}
                  {req.date ? new Date(req.date).toLocaleDateString() : "N/A"}
                </p>

               
                <div className="mt-4 flex gap-3">
             <button
  disabled={!canWriteExperience}
  className={`px-4 py-2 rounded ${
    canWriteExperience ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-600"
  }`}
  onClick={() =>
    navigate("/student/write-experience", { state: { companyName: req.companyName } })
  }
>
  Write Pattern/Experience
</button>

<button
  className="px-4 py-2 bg-green-600 text-white rounded"
  onClick={() =>
    navigate("/student/read-experiences", { state: { companyName: req.companyName } })
  }
>
  Read Previous Experiences
</button>

                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
