import * as Yup from "yup";

const schema = Yup.object({
  title: Yup.string("Requerido")
    .required("Requerido")
    .min(3, "Minimo 3 caracteres")
    .max(100, "Maximo 100 caracteres"),
  price: Yup.number("Requerido")
    .required("Requerido")
    .min(1, "Requerido")
    .max(999999, "Maximo 999999"),
  description: Yup.string("Requerido")
    .required("Requerido")
    .min(3, "Minimo 3 caracteres")
    .max(400, "Maximo 400 caracteres"),
  image: Yup.string("Requerido")
    .url("Formato url invalido")
    .required("Requerido"),
  category_id: Yup.number("Requerido").required("Requerido"),
});

export default schema;
