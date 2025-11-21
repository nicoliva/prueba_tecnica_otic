import { Grid } from "@mui/material";
import FormikTextField from "../../../../../../components/form/FormikTextField";

const Form = () => {
  return (
    <Grid container direction="column" gap={2}>
      <FormikTextField name="name" label="Nombre" />
    </Grid>
  );
};

export default Form;
