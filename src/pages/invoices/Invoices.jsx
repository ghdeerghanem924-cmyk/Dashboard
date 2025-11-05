import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import React from "react";
import { columns, rows } from "./Data";

const Invoices = () => {
    return(
        <Box sx={{ height: 650, width: "99%", mx: "auto" }}>
        <DataGrid
          checkboxSelection
          rows={rows}
          columns={columns}
        />
    </Box>
    )
}
export default Invoices;