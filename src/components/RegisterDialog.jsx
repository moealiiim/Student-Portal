import { Dialog, DialogTitle, DialogContent, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import RegisterForm from "./RegisterForm.jsx";

export default function RegisterDialog({ open, onClose, courses, defaultCourseId }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        Registrera dig
        <IconButton onClick={onClose} aria-label="Stäng" sx={{ position: "absolute", right: 8, top: 8 }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <RegisterForm
          courses={courses}
          defaultCourseId={defaultCourseId}
          onSuccess={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}