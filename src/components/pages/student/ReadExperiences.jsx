import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function ReadExperiences() {
  const [experiences, setExperiences] = useState([]);
  const location = useLocation();
  const companyName = location.state?.companyName;

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("experiences")) || [];
    const filtered = companyName
      ? stored.filter((exp) => exp.companyName === companyName)
      : stored;
    setExperiences(filtered);
  }, [companyName]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        {companyName ? `${companyName} Experiences` : "All Experiences"}
      </h2>

      {experiences.length === 0 ? (
        <p>No experiences yet.</p>
      ) : (
        <div className="space-y-4">
          {experiences.map((exp) => (
            <div key={exp.id} className="border p-4 rounded shadow">
              <h3 className="font-bold">{exp.companyName}</h3>
              <p>Date: {exp.date}</p>
              <p>Rounds: {exp.rounds}</p>
              <p>Pattern: {exp.pattern}</p>
              <p>Questions: {exp.questions}</p>
              <p>Status: {exp.status}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ReadExperiences;

