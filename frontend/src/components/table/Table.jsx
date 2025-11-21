import { TableContainer, Table } from "@mui/material";
import { TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { flexRender } from "@tanstack/react-table";

const TableMain = ({ headers, rows, empty_message }) => {
  return (
    <TableContainer border={1} borderColor="#DADADA" sx={{ maxHeight: "600px" }} >
      <Table sx={{ minWidth: 650 }} border={1} borderColor="#DADADA">
        <Header headers={headers} />
        {rows.length > 0 && <Body rows={rows} />}
        {rows.length === 0 && <BodyEmpty message={empty_message} />}
      </Table>
    </TableContainer>
  );
};

const header_style = { background: "#ebebeb", color: "#000000", fontWeight: "600", padding: "5px 16px" };
const cell_style = { height: "35px", padding: "5px 16px", whiteSpace: "nowrap" };

const Header = ({ headers }) => {
  return (
    <TableHead>
      {headers.map((hg) => (
        <TableRow key={hg.id}>
          {hg.headers.map((header) => (
            <TableCell key={header.id} sx={header_style}>
              {flexRender(header.column.columnDef.header, header.getContext())}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableHead>
  );
};

const Body = ({ rows }) => {
  return (
    <TableBody>
      {rows.map((row) => (
        <TableRow key={row.id}>
          {row.getVisibleCells().map((cell) => (
            <TableCell key={cell.id} sx={cell_style}>
              {flexRender(cell.column.columnDef.cell, cell.getContext())}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  );
};

const BodyEmpty = ({ message }) => {
  return (
    <TableBody>
      <TableRow>
        <TableCell colSpan="999" sx={cell_style}>
          {message}
        </TableCell>
      </TableRow>
    </TableBody>
  );
};

export default TableMain;
