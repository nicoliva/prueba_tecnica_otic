import { Grid } from "@mui/material";

const TableHeader = ({ title, children }) => {
  return (
    <Grid
      container
      justifyContent="space-between"
      alignItems="center"
      border={1}
      borderColor="#DADADA"
      p="16px 16px"
      sx={{ width: "100%", borderBottom: "none" }}
    >
      <Grid container>{title}</Grid>
      <Grid container>{children}</Grid>
    </Grid>
  );
};

export default TableHeader;
