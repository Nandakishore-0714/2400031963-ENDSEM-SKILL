import React, { useEffect } from "react";
import BirthdayItem from "./BirthdayItem.jsx";

export default function BirthdayList() {
  const students = [
    { id: 1, name: "Rahul", birthday: "2025-11-28" },
    { id: 2, name: "Priya", birthday: "2025-12-10" },
    { id: 3, name: "Arjun", birthday: "2025-11-28" }
  ];

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];

    students.forEach((student) => {
      if (student.birthday === today) {
        alert(`🎉 Today is ${student.name}'s Birthday!`);
      }
    });
  }, []);

  return (
    <div>
      {students.map((s) => (
        <BirthdayItem key={s.id} student={s} />
      ))}
    </div>
  );
}
