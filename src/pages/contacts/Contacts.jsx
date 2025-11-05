import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import React from "react";
import { columns, rows } from "./Data";
import { GridToolbar } from "@mui/x-data-grid";
import Header from "../../components/Header";

const Contacts = () => {
  return (
    <Box sx={{ height: 650, width: "99%", mx: "auto" }}>
      <Header title={"Contacts"} subTitle={""} />
      <DataGrid
        components={{
          toolbar: GridToolbar,
        }}
        rows={rows}
        columns={columns}
      />
    </Box>
  );
};
export default Contacts;
