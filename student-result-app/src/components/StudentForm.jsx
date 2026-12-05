import { useState } from "react";

function StudentForm({ student, onSave, onCancel }) {
  // If a student is passed in, we are editing. Otherwise we are adding.
  const [form, setForm] = useState(
    student || { name: "", section: "", marks: "", grade: "" }
  );

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.section || form.marks === "" || !form.grade) {
      alert("Please fill all fields");
      return;
    }
    onSave({ ...form, marks: Number(form.marks) });
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{student ? "Edit Student" : "Add Student"}</h2>
      <div><input name="name" placeholder="Name" value={form.name} onChange={handleChange} /></div>
      <div><input name="section" placeholder="Section" value={form.section} onChange={handleChange} /></div>
      <div><input name="marks" type="number" placeholder="Marks" value={form.marks} onChange={handleChange} /></div>
      <div><input name="grade" placeholder="Grade" value={form.grade} onChange={handleChange} /></div>
      <button type="submit">{student ? "Save Changes" : "Add Student"}</button>{" "}
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default StudentForm;
