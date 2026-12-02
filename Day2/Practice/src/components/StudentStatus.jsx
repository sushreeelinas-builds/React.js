import React from "react";

const StudentStatus = ({ isStudent }) => {
  return (
    <h2>
      Elina is a {isStudent ? "Student" : "Not a Student"}
    </h2>
  );
};

export default StudentStatus;