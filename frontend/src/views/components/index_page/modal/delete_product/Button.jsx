import useOpen from "../../../../../hooks/useOpen";
import { IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AlertModal from "../../../../../components/modal/Alert";
import { useUseDeleteProductsMutation } from "../../../../../redux/rtk/demo_api";
import useRtkAlert from "../../../../../hooks/useRtkAlert";

const MainButton = ({ product }) => {
  const { open, handleOpen, handleClose } = useOpen();
  const [deleteProduct, result] = useUseDeleteProductsMutation();
  useRtkAlert({ result, success: "success", error: "error" });
  
  const handleSave = async () => {
    await deleteProduct({ id: product.id });
    handleClose();
  }

  return (
    <div>
      <IconButton size="small" variant="contained" onClick={handleOpen}>
        <DeleteIcon />
      </IconButton>
      <AlertModal title={title} subtitle={subtitle} open={open} onClose={handleClose} handleSave={handleSave}  />
    </div>
  );
};

export default MainButton;

const title = "¿Estas seguro de querer eliminar el producto?";
const subtitle = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
