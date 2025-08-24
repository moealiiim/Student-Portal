import { useEffect, useMemo, useState } from "react";
import { TextField, Button, MenuItem, Box, Alert } from "@mui/material";
import { useRegistration } from "../context/RegistrationContext.jsx";

export default function RegisterForm({ courses, defaultCourseId, onSuccess, compact = false }) {
  const { addRegistration } = useRegistration();
  const [values, setValues] = useState({ name: "", email: "", courseId: defaultCourseId || "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (defaultCourseId) setValues((v) => ({ ...v, courseId: defaultCourseId }));
  }, [defaultCourseId]);

  const courseOptions = useMemo(() => courses.map((c) => ({ value: c.id, label: c.title })), [courses]);

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = "Namn är obligatoriskt";
    if (!values.email.trim()) e.email = "E-post är obligatorisk";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "Ogiltig e-post";
    if (!values.courseId) e.courseId = "Välj en kurs";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field) => (ev) => setValues({ ...values, [field]: ev.target.value });

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    addRegistration(values);
    setDone(true);
    onSuccess?.(values);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: "grid", gap: 2 }}>
      {done && <Alert severity="success">Tack! Din anmälan är registrerad.</Alert>}

      <TextField
        label="Namn"
        value={values.name}
        onChange={handleChange("name")}
        error={!!errors.name}
        helperText={errors.name}
        size={compact ? "small" : "medium"}
        required
      />

      <TextField
        label="E-post"
        type="email"
        value={values.email}
        onChange={handleChange("email")}
        error={!!errors.email}
        helperText={errors.email}
        size={compact ? "small" : "medium"}
        required
      />

      <TextField
        select
        label="Kurs"
        value={values.courseId}
        onChange={handleChange("courseId")}
        error={!!errors.courseId}
        helperText={errors.courseId}
        size={compact ? "small" : "medium"}
        required
      >
        {courseOptions.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </TextField>

      <Button variant="contained" type="submit" size={compact ? "small" : "medium"}>Registrera dig</Button>
    </Box>
  );
}