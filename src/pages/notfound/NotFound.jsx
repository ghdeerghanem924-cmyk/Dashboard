import { Box, Typography, useTheme } from "@mui/material";
import React from "react";
 const NotFound = () => {
    const theme = useTheme();
    return(
        <Box>
            <Typography align="center" color={theme.palette.error.main}>
                <br/>
                <br/>
                Please try agin leter
            </Typography>
        </Box>
    )
 };
 export default NotFound;