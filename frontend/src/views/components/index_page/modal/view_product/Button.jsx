import { IconButton } from "@mui/material";
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import useOpen from "../../../../../hooks/useOpen";
import Modal from "../../../../../components/modal/Modal";
import SimpleCard from "../../../../../components/card/SimpleCard";

const MainButton = ({ product }) => {
  const { open, handleOpen, handleClose } = useOpen();

  return (
    <div>
      <IconButton size="small" variant="contained" onClick={handleOpen}>
        <RemoveRedEyeIcon />
      </IconButton>
      <Modal width="auto" open={open} onClose={handleClose}>
        <SimpleCard product={product} />
      </Modal>
    </div>
  );
};

export default MainButton;
