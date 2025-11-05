import { Box, Paper, Stack, Typography } from "@mui/material";
import { ResponsivePie } from "@nivo/pie";
import React from "react";



const Card = ({ icon, title, subTitle, data, increase,scheme }) => {
  return (
    <div>
      <Paper
        sx={{
            flexGrow:'1',
          minWidth: "333px",
          padding: "1.5px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Stack direction={"column"} gap={1}>
          {icon}
          <Typography>{title}</Typography>
          <Typography>{subTitle}</Typography>
        </Stack>

        <Stack direction={"column"} sx={{textAlign:'center'}}>
          <Box sx={{ height: "100px",width:'100px' }}>
            <ResponsivePie /* or Pie for fixed dimensions */
              data={data}
              margin={{ top: 10, right: 80, bottom: 10, left: 80 }}
              innerRadius={0.5}
              colors={{ scheme: scheme }}
              padAngle={0.6}
              cornerRadius={2}
              activeOuterRadiusOffset={8}
               arcLinkLabelsColor={{ from: 'color' }}
               enableArcLinkLabels={false}
              enableArcLabels={false}
              arcLabelsTextColor={{ from: "color", modifiers: [["darker", 2]] }}
              
            />
          </Box>
          <Typography>{increase}</Typography>
        </Stack>
      </Paper>
    </div>
  );
};
export default Card;
