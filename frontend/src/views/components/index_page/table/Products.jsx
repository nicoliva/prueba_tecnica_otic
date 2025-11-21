import { Grid } from "@mui/material";
import Table from "../../../../components/table/Table";
import TableHeader from "../../../../components/table/TableHeader";
import ViewProductButton from "../modal/view_product/Button";
import CreateProductButton from "../modal/create_product/Button";
import DeleteProductButton from "../modal/delete_product/Button";
import UpdateProductButton from "../modal/update_product/Button";
import useTable from "../../../../hooks/useTable";

const TableWrapper = ({ products }) => {
  const { table, headers, rows } = useTable({ columns, data: products });

  return (
    <Grid container sx={{ width: "100%", maxWidth: "1250px" }}>
      <TableHeader title="Productos">
        <Grid container gap={2}>
          <input type="search" onChange={(e) => table?.setGlobalFilter(String(e.target.value))} placeholder="Buscar..."/>
          <CreateProductButton />
        </Grid>
      </TableHeader>
      <Table headers={headers} rows={rows} empty_message="No hay productos" />
    </Grid>
  );
};

export default TableWrapper;

const columns = [
  { header: "Titulo", accessorKey: "title" },
  { header: "Precio", accessorKey: "price" },
  { header: "Categoria", accessorKey: "category" },
  {
    header: " ",
    cell: ({ row }) => {
      return (
        <Grid container justifyContent="flex-end" gap={1} wrap="nowrap">
          <ViewProductButton product={row.original} />
          <UpdateProductButton product={row.original} />
          <DeleteProductButton product={row.original} />
        </Grid>
      );
    },
  },
];
