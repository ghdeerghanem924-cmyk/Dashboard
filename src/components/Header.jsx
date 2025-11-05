import { Box, Typography, useTheme } from "@mui/material";
import React from "react";

const Header = ({ title,subTitle }) => {
  const theme = useTheme();
  return (
    <div>
      <Box sx={{mb:'4'}}>
        <Typography
          sx={{ color: theme.palette.info.light, fontWeight: "bold" }}
          variant="h5"
        >
          {title}
        </Typography>
        <Typography variant="body2">{subTitle}</Typography>
      </Box>
    </div>
  );
};
export default Header;
