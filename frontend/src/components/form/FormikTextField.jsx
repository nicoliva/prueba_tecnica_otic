import { TextField } from "@mui/material";
import { useField } from "formik";

const FormikTextField = ({ name, ...props }) => {
  const [field, meta] = useField(name);

  return (
    <TextField
      size="small"
      variant="outlined"
      {...props}
      {...field}
      helperText={meta.touched && meta.error}
      error={meta.touched && Boolean(meta.error)}
    />
  );
};

export default FormikTextField;
