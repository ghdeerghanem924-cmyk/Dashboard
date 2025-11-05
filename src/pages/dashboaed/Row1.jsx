import { Stack, useTheme } from "@mui/material";
import React from "react";
import Card from "./Card";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PointOfSaleRoundedIcon from "@mui/icons-material/PointOfSaleRounded";
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";
import TrafficRoundedIcon from "@mui/icons-material/TrafficRounded";
import { data1, data2, data3, data4 } from "./Data";

const Row1 = () => {
  const theme = useTheme();
  return (
    <Stack
      direction={"row"}
      sx={{
        gap: "2px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: { xs: "center", sm: "space-between" },
        mb:2
      }}
    >
      <Card
        icon={
          <EmailRoundedIcon
            sx={{ fontSize: "23px", color: theme.palette.secondary.main }}
          />
        }
        title={"12.361"}
        subTitle={"Email Sent"}
        increase={"+14%"}
        data={data1}
        scheme={"nivo"}
      />

      <Card
        icon={
          <PointOfSaleRoundedIcon
            sx={{ fontSize: "23px", color: theme.palette.secondary.main }}
          />
        }
        title={"431.225"}
        subTitle={"Sales obtained"}
        increase={"+21%"}
        data={data2}
        scheme={"category10"}
      />

      <Card
        icon={
          <PersonAddAlt1RoundedIcon
            sx={{ fontSize: "23px", color: theme.palette.secondary.main }}
          />
        }
        title={"32.441"}
        subTitle={"New clients"}
        increase={"+5%"}
        data={data3}
        scheme={"dark2"}
      />

      <Card
        icon={
          <TrafficRoundedIcon
            sx={{ fontSize: "23px", color: theme.palette.secondary.main }}
          />
        }
        title={"1.325.134"}
        subTitle={"Trafic Recieved"}
        increase={"+43%"}
        data={data4}
        scheme={"set1"}
      />
    </Stack>
  );
};
export default Row1;
