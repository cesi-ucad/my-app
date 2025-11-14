import React from "react";

function StudentCard({ student }) {
  return (
    <div style={styles.card}>
      <h3>{student.name}</h3>
      <p>Âge : {student.age}</p>
    </div>
  );
}

const styles = {
  card: {
    background: "#f0f0f0",
    padding: "12px",
    margin: "8px",
    borderRadius: "8px",
  },
};

export default StudentCard;
