import { useEffect } from "react";
import Form from "./form/Form";
import ValidationSchema from "./form/ValidationSchema";
import { Button } from "@mui/material";
import { useFormik, FormikProvider } from "formik";
import useOpen from "../../../../../hooks/useOpen";
import useRtkAlert from "../../../../../hooks/useRtkAlert";
import Drawer from "../../../../../components/drawer/Drawer";
import { useObtainCategoryQuery, useCreateProductsMutation } from "../../../../../redux/rtk/demo_api";

const MainButton = () => {
  const { open, handleOpen, handleClose } = useOpen();
  const { data: categories = [] } = useObtainCategoryQuery();
  const [createProduct, result] = useCreateProductsMutation();
  useRtkAlert({ success: "success", error: "error", result });

  const handleSave = async (values, action) => {
    await createProduct({ body: values });
    action.resetForm();
    handleClose();
  };

  const formik = useFormik({
    initialValues: initial_values,
    validationSchema: ValidationSchema,
    onSubmit: async (values, action) => await handleSave(values, action),
  });

  useEffect(() => {
    if (!open) formik.validateForm();
  }, [open]);

  return (
    <div>
      <Button size="small" variant="contained" onClick={handleOpen}>
        crear producto
      </Button>
      <FormikProvider value={formik}>
        <Drawer title="Crear producto" open={open} onClose={handleClose} handleSave={formik.handleSubmit} >
          <Form categories={categories}/>
        </Drawer>
      </FormikProvider>
    </div>
  );
};

export default MainButton;

const initial_values = {
  title: "",
  price: "",
  description: "",
  image_url: "",
  // category_id: "",
};
