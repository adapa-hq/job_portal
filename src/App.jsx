import React, { useState } from "react";
import "./App.css";

import Fresher from "./Fresher/Fresher";
import Experienced from "./Experienced/Experienced";
import CandidateSelection from "./CandidateSelection/CandidateSelection";

function App() {
  const [candidateType, setCandidateType] = useState("");
  const [candidates, setCandidates] = useState([]);

  function addCandidate(candidate) {
    setCandidates(prev => [
      ...prev,
      { ...candidate, id: Date.now() }
    ]);
  }

  return (
    <div className="container">

      <h1>Candidate Registration</h1>

      <label>Select Candidate Type</label>

      <select
        value={candidateType}
        onChange={e => setCandidateType(e.target.value)}
      >
        <option value="">Select Type</option>
        <option value="fresher">Fresher</option>
        <option value="experienced">Experienced</option>
        <option value="selection">Candidate Selection</option>
      </select>

      {candidateType === "fresher" && (
        <Fresher onAdd={addCandidate} />
      )}

      {candidateType === "experienced" && (
        <Experienced onAdd={addCandidate} />
      )}

      {candidateType === "selection" && (
        <CandidateSelection candidates={candidates} />
      )}

    </div>
  );
}

export default App;