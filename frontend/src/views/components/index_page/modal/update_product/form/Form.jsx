import { Grid } from "@mui/material";
import FormikSelect from "../../../../../../components/form/FormikSelect";
import FormikTextField from "../../../../../../components/form/FormikTextField";

const Form = ({ categories }) => {
  return (
    <Grid container direction="column" gap={2}>
      <FormikTextField name="title" label="Titulo" />
      <FormikTextField type="number" name="price" label="Precio" />
      <FormikTextField name="description" label="Descripción" multiline rows={5} />
      <FormikSelect name="category_id" label="Categoria" options={categories} label_key="name" value_key="id" />
      <FormikTextField name="image" label="Imagen URL" />
    </Grid>
  );
};

export default Form;
