import { Grid, Drawer, Button } from "@mui/material";
import { useFormikContext } from "formik";

const DrawerMain = ({ title, open, onClose, handleSave, children }) => {
  const { isValid, isSubmitting } = useFormikContext();

  return (
    <Drawer anchor="right" open={open} onClose={onClose} sx={{ width: "100%", height: "100vh" }}>
      <div style={{ display: "grid", gridTemplateRows: "auto 1fr auto", width: "100vw", maxWidth: "650px", height: "100%" }}>
        <Grid container padding="16px">
          <h1 style={{ margin: "0" }}>{title}</h1>
        </Grid>
        <Grid container direction="column" padding="16px">
          {children}
        </Grid>
        <Grid container justifyContent="flex-end" border={1} borderColor="#DADADA" padding="16px">
          <Button disabled={!isValid || isSubmitting} variant="contained" onClick={handleSave}>
            Guardar
          </Button>
        </Grid>
      </div>
    </Drawer>
  );
};

export default DrawerMain;
