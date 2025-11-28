import React from "react";

export default function BirthdayItem({ student }) {
  return (
    <p>
      <strong>{student.name}</strong> — {student.birthday}
    </p>
  );
}
