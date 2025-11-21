import { Grid } from "@mui/material";
import Table from "../../../../components/table/Table";
import TableHeader from "../../../../components/table/TableHeader";
import CreateCategoryButton from "../modal/create_category/Button";
import useTable from "../../../../hooks/useTable";

const TableWrapper = ({ categories }) => {
  const {  headers, rows } = useTable({ columns, data: categories });

  return (
    <Grid container sx={{ width: "100%", maxWidth: "1250px" }}>
      <TableHeader title="Categorias">
        <CreateCategoryButton />
      </TableHeader>
      <Table headers={headers} rows={rows} empty_message="No hay categorias"/>
    </Grid>
  );
};

export default TableWrapper;

const columns = [{ header: "Nombre", accessorKey: "name" }];
