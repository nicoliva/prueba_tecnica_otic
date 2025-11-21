import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { useFormikContext } from "formik";

const FormikSelect = ({ name, label, options, label_key, value_key }) => {
  const { values, setFieldValue} = useFormikContext();
  const handleChange = (event) => setFieldValue(name, event.target.value);

  return (
    <FormControl fullWidth size="small">
      <InputLabel>{label}</InputLabel>
      <Select label={label} value={values[name] || ""} onChange={handleChange}>
        {options.map((option) => (
          <MenuItem value={option[value_key]}>{option[label_key]}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default FormikSelect;
