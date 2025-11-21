import { useEffect } from "react";
import { toast } from "react-toastify";

const useRtkAlert = ({ result, success, error }) => {
  const { isLoading, isUninitialized, status } = result;

  useEffect(() => {
    if (!isLoading && !isUninitialized) {
      const config = { position: "bottom-left" };
      if (status === "fulfilled") toast.success(success, config);
      else toast.error(error, config);
    }
  }, [result]);
};

export default useRtkAlert;
