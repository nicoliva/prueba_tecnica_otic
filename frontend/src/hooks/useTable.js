import { useState } from "react";
import { useReactTable, getFilteredRowModel, getCoreRowModel } from "@tanstack/react-table";

const useTable = ({ columns, data }) => {
  const [filter, setFilter] = useState("");
  const table = useReactTable({
    data,
    columns,
    state: { globalFilter: filter },
    globalFilterFn: "includesString",
    onGlobalFilterChange: setFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return {
    table,
    headers: table?.getHeaderGroups(),
    rows: table?.getRowModel()?.rows,
  };
};

export default useTable;
