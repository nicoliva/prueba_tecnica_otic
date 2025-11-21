import { useEffect } from "react";
import Form from "./form/Form";
import ValidationSchema from "./form/ValidationSchema";
import { Button } from "@mui/material";
import { useFormik, FormikProvider } from "formik";
import useOpen from "../../../../../hooks/useOpen";
import useRtkAlert from "../../../../../hooks/useRtkAlert";
import Drawer from "../../../../../components/drawer/Drawer";
import { useCreateCategoryMutation } from "../../../../../redux/rtk/demo_api";

const MainButton = () => {
  const { open, handleOpen, handleClose } = useOpen();
  const [createCategory, result] = useCreateCategoryMutation();
  useRtkAlert({ success: "success", error: "error", result });

  const handleSave = async (values, action) => {
    await createCategory({ body: values });
    action.resetForm();
    handleClose();
  };

  const formik = useFormik({
    initialValues: { name: "" },
    validationSchema: ValidationSchema,
    onSubmit: async (values, action) => await handleSave(values, action),
  });

  useEffect(() => {
    if (!open) formik.validateForm();
  }, [open]);

  return (
    <div>
      <Button size="small" variant="contained" onClick={handleOpen}>
        Crear categoria
      </Button>
      <FormikProvider value={formik}>
        <Drawer title="Crear categoria" open={open} onClose={handleClose} handleSave={formik.handleSubmit} >
          <Form />
        </Drawer>
      </FormikProvider>
    </div>
  );
};

export default MainButton;
