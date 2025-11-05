import { Box, useTheme } from "@mui/material";

import React from "react";
import Geo from "./geo";


const Geography = () => {
  const theme = useTheme();
  return (
    <Box
      sx={{ height: "75vh", border: `1px solid ${theme.palette.text.primary}` }}
    >
      <Geo />
    </Box>
  );
};
export default Geography;
