
import React from "react";
import "./CandidateSelection.css";

function CandidateSelection({ candidates }) {
  return (
    <div className="selection-box">

      <h2>Candidate Selection</h2>

      <h3>Total Candidates: {candidates.length}</h3>

      {candidates.map((candidate) => (
        <div className="candidate-card" key={candidate.id}>

          <h3>
            {candidate.firstName} {candidate.lastName}
          </h3>

          <p>Email: {candidate.email}</p>
          <p>Mobile: {candidate.mobile}</p>
          <p>Skills: {candidate.skills}</p>
          <p>Location: {candidate.location}</p>
          <p>Candidate Type: {candidate.type}</p>
          <p>Resume: {candidate.resumeName}</p>

          {candidate.type === "Fresher" && (
            <>
              <p>College: {candidate.college}</p>
              <p>Pass-out Year: {candidate.passoutYear}</p>
            </>
          )}

          {candidate.type === "Experienced" && (
            <>
              <p>Company: {candidate.currentCompany}</p>
              <p>Experience: {candidate.experience} months</p>
              <p>Designation: {candidate.currentDesignation}</p>
              <p>Current CTC: {candidate.currentCTC}</p>
              <p>Expected CTC: {candidate.expectedCTC}</p>
            </>
          )}

        </div>
      ))}

      {candidates.length === 0 && (
        <p>No candidates registered yet.</p>
      )}

    </div>
  );
}

export default CandidateSelection;