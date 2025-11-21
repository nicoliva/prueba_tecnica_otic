import { useEffect } from "react";
import useOpen from "../../../../../hooks/useOpen";
import Drawer from "../../../../../components/drawer/Drawer";
import { IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import Form from "./form/Form";
import ValidationSchema from "./form/ValidationSchema";
import { useFormik, FormikProvider } from "formik";
import { useObtainCategoryQuery, useUpdateProductsMutation } from "../../../../../redux/rtk/demo_api";
import useRtkAlert from "../../../../../hooks/useRtkAlert";

const MainButton = ({ product }) => {
  const { open, handleOpen, handleClose } = useOpen();
  const { data: categories = [] } = useObtainCategoryQuery();
  const [updateProduct, result] = useUpdateProductsMutation();
  useRtkAlert({ result, success: "success", error: "error" });

  const handleSave = async (values, action) => {
    await updateProduct({ id: product.id, body: values });
    action.resetForm();
    handleClose();
  };

  const formik = useFormik({
    initialValues: {
      title: product.title,
      price: product.price,
      description: product.description,
      image: product.image,
      category_id: product.category_id,
    },
    validationSchema: ValidationSchema,
    onSubmit: async (values, action) => await handleSave(values, action),
  });

  useEffect(() => {
    if (!open) formik.validateForm();
  }, [open]);

  return (
    <div>
      <IconButton size="small" variant="contained" onClick={handleOpen}>
        <EditIcon />
      </IconButton>
      <FormikProvider value={formik}>
        <Drawer
          title="Actualizar producto"
          open={open}
          onClose={handleClose}
          handleSave={formik.handleSubmit}
        >
          <Form categories={categories} />
        </Drawer>
      </FormikProvider>
    </div>
  );
};

export default MainButton;
