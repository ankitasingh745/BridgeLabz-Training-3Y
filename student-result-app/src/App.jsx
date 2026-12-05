import { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list"); // "list" | "form" | "details"

  async function handleLoad() {
    try {
      setStudents(await getStudents());
    } catch (err) {
      alert(err.message + ". Is JSON Server running on port 3001?");
    }
  }

  async function handleSave(data) {
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, data);
        alert("Student updated! Click 'Load Students' to refresh.");
      } else {
        await addStudent(data);
        alert("Student added! Click 'Load Students' to refresh.");
      }
      setSelectedStudent(null);
      setMode("list");
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this student?")) return;
    try {
      await deleteStudent(id);
      alert("Student deleted! Click 'Load Students' to refresh.");
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      {mode === "list" && (
        <StudentList
          students={students}
          onLoad={handleLoad}
          onAdd={() => { setSelectedStudent(null); setMode("form"); }}
          onEdit={(s) => { setSelectedStudent(s); setMode("form"); }}
          onDelete={handleDelete}
          onView={(s) => { setSelectedStudent(s); setMode("details"); }}
        />
      )}

      {mode === "form" && (
        <StudentForm
          key={selectedStudent ? selectedStudent.id : "new"}
          student={selectedStudent}
          onSave={handleSave}
          onCancel={() => { setSelectedStudent(null); setMode("list"); }}
        />
      )}

      {mode === "details" && (
        <StudentDetails
          student={selectedStudent}
          onBack={() => { setSelectedStudent(null); setMode("list"); }}
        />
      )}
    </div>
  );
}

export default App;
