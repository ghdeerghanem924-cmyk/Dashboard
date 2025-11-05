import {
  Box,
  IconButton,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import React from "react";
import LineChart from "../lineChart/LineChart";
import GetAppRoundedIcon from "@mui/icons-material/GetAppRounded";
import { Transactions } from "../dashboaed/Data";

const Row2 = () => {
  const theme = useTheme();
  return (
    <Stack direction={"row"} flexWrap={"wrap"} sx={{ gap: "2.5px", mt: "3px" }}>
      <Paper sx={{ maxWidth: 900, flexGrow: 1,minWidth:'400px' }}>
        <Stack
          direction={"row"}
          flexWrap={"wrap"}
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Box>
            <Typography
              color={theme.palette.secondary.main}
              mb={1}
              mt={2}
              ml={4}
              variant="h6"
            >
              Revenue Generated
            </Typography>
            <Typography variant="body2" ml={4}>
              $59.342.32
            </Typography>
          </Box>
          <Box>
            <IconButton sx={{ mr: 3 }}>
              <GetAppRoundedIcon />
            </IconButton>
          </Box>
        </Stack>

        <LineChart isDashboard={true} />
      </Paper>

      <Box
        sx={{
          overflow: "auto",
          maxHeight: 380,
          flexGrow: 1,
          minWidth: "280px",
        }}
      >
        <Paper>
          <Typography
            color={theme.palette.secondary.main}
            fontWeight={"bold"}
            p={1.2}
            variant="h6"
          >
            Recent Trasactions
          </Typography>
        </Paper>

        {Transactions.map((item) => {
          return (
            <Paper
              sx={{
                mt: 1,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box p={1.2}>
                <Typography variant="body1" fontWeight="600">
                  test1
                </Typography>
                <Typography variant="body1">test2</Typography>
              </Box>
              <Typography variant="body1">test3</Typography>
              <Typography
                variant="body2"
                bgcolor={theme.palette.error.main}
                color={theme.palette.getContrastText(theme.palette.error.main)}
              >
                $test4
              </Typography>
            </Paper>
          );
        })}
      </Box>
    </Stack>
  );
};
export default Row2;
