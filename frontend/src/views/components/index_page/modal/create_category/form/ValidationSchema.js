import * as Yup from "yup";

const schema = Yup.object({
  name: Yup.string()
    .required("Requerido")
    .min(3, "Minimo 3 caracteres")
    .max(100, "Maximo 100 caracteres"),
});

export default schema;
