import React from "react";
import Row1 from "./Row1";
import Row2 from "./Row2";
import Row3 from "./Row3";
import { Box, Button, Stack } from "@mui/material";
import { DownloadOutlined } from "@mui/icons-material";
import Header from "../../components/Header";

const Dashboard = () => {
  return (
    <div>
      <Stack direction={'row'} sx={{justifyContent:'space-between'}}>
        <Header title={"Dashboard"} subTitle={"Welcom to your dashboard"} />

        <Box sx={{ textAlign: "right", mb: 1 }}>
          <Button
            sx={{ padding: "6px 8px", textTransform: "capitalize" }}
            variant="contained"
            color="primary"
          >
            <DownloadOutlined />
            Download Reports
          </Button>
        </Box>
      </Stack>

      <Row1 />
      <Row2 />
      <Row3 />
    </div>
  );
};
export default Dashboard;
