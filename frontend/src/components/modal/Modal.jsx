import { Grid, Modal } from "@mui/material";

const DrawerMain = ({ width, height, open, onClose, children }) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Grid container direction="column" gap={1} sx={{ ...style, width, height }}>
        {children}
      </Grid>
    </Modal>
  );
};

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "#FFFFFF",
};

export default DrawerMain;
