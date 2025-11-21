import { Grid, Modal, Button } from "@mui/material";

const DrawerMain = ({ title, subtitle, open, onClose, handleSave }) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Grid container direction="column" gap={1} sx={style}>
        <Grid container justifyContent="center">
          <h2 style={{ textAlign: "center" }}>{title}</h2>
          <p style={{ textAlign: "center" }}>{subtitle}</p>
        </Grid>
        <Grid container justifyContent="center" gap={2}>
          <Button variant="contained" color="error" onClick={onClose}>Cancelar</Button>
          <Button variant="contained" onClick={handleSave}>Confirmar</Button>
        </Grid>
      </Grid>
    </Modal>
  );
};

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "750px",
  bgcolor: "#FFFFFF",
  padding: "32px 16px",
};

export default DrawerMain;
