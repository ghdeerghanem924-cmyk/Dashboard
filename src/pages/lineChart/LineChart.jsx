import React from "react";
import { ResponsiveLine } from '@nivo/line'
import { Box, useTheme } from "@mui/material";


const data = [
  {
    "id": "japan",
    "data": [
      {
        "x": "plane",
        "y": 237
      },
      {
        "x": "helicopter",
        "y": 62
      },
      {
        "x": "boat",
        "y": 26
      },
      {
        "x": "train",
        "y": 2
      },
      {
        "x": "subway",
        "y": 90
      },
      {
        "x": "bus",
        "y": 112
      },
      {
        "x": "car",
        "y": 223
      },
      {
        "x": "moto",
        "y": 187
      },
      {
        "x": "bicycle",
        "y": 178
      },
      {
        "x": "horse",
        "y": 186
      },
      {
        "x": "skateboard",
        "y": 260
      },
      {
        "x": "others",
        "y": 52
      }
    ]
  },
  {
    "id": "france",
    "data": [
      {
        "x": "plane",
        "y": 76
      },
      {
        "x": "helicopter",
        "y": 273
      },
      {
        "x": "boat",
        "y": 119
      },
      {
        "x": "train",
        "y": 282
      },
      {
        "x": "subway",
        "y": 248
      },
      {
        "x": "bus",
        "y": 280
      },
      {
        "x": "car",
        "y": 10
      },
      {
        "x": "moto",
        "y": 191
      },
      {
        "x": "bicycle",
        "y": 46
      },
      {
        "x": "horse",
        "y": 218
      },
      {
        "x": "skateboard",
        "y": 223
      },
      {
        "x": "others",
        "y": 97
      }
    ]
  },
  {
    "id": "us",
    "data": [
      {
        "x": "plane",
        "y": 215
      },
      {
        "x": "helicopter",
        "y": 88
      },
      {
        "x": "boat",
        "y": 155
      },
      {
        "x": "train",
        "y": 55
      },
      {
        "x": "subway",
        "y": 7
      },
      {
        "x": "bus",
        "y": 66
      },
      {
        "x": "car",
        "y": 205
      },
      {
        "x": "moto",
        "y": 92
      },
      {
        "x": "bicycle",
        "y": 169
      },
      {
        "x": "horse",
        "y": 151
      },
      {
        "x": "skateboard",
        "y": 5
      },
      {
        "x": "others",
        "y": 169
      }
    ]
  },
  {
    "id": "germany",
    "data": [
      {
        "x": "plane",
        "y": 298
      },
      {
        "x": "helicopter",
        "y": 161
      },
      {
        "x": "boat",
        "y": 268
      },
      {
        "x": "train",
        "y": 251
      },
      {
        "x": "subway",
        "y": 182
      },
      {
        "x": "bus",
        "y": 93
      },
      {
        "x": "car",
        "y": 207
      },
      {
        "x": "moto",
        "y": 23
      },
      {
        "x": "bicycle",
        "y": 138
      },
      {
        "x": "horse",
        "y": 34
      },
      {
        "x": "skateboard",
        "y": 148
      },
      {
        "x": "others",
        "y": 213
      }
    ]
  },
  {
    "id": "norway",
    "data": [
      {
        "x": "plane",
        "y": 132
      },
      {
        "x": "helicopter",
        "y": 117
      },
      {
        "x": "boat",
        "y": 153
      },
      {
        "x": "train",
        "y": 172
      },
      {
        "x": "subway",
        "y": 74
      },
      {
        "x": "bus",
        "y": 152
      },
      {
        "x": "car",
        "y": 187
      },
      {
        "x": "moto",
        "y": 213
      },
      {
        "x": "bicycle",
        "y": 8
      },
      {
        "x": "horse",
        "y": 262
      },
      {
        "x": "skateboard",
        "y": 210
      },
      {
        "x": "others",
        "y": 170
      }
    ]
  }
]
const LineChart = ({isDashboard = false}) => {
    const theme = useTheme();
    return(


    <Box sx={{height: isDashboard ?  '280px' : '75vh'}}>
    <ResponsiveLine /* or Line for fixed dimensions */
        data={data}
        theme={{
          textColor: theme.palette.text.primary,
          fontSize: 11,
          axis: {
            domain: {
              line: {
                stroke: theme.palette.divider,
                strokeWidth: 1,
              },
            },
            legend: {
              text: {
                fontSize: 12,
                fill: theme.palette.text.primary,
              },
            },
            ticks: {
              line: {
                stroke: theme.palette.divider,
                strokeWidth: 1,
              },
              text: {
                fontSize: 11,
                fill: theme.palette.text.secondary,
              },
            },
          },
          grid: {
            line: {
              stroke: theme.palette.divider,
              strokeWidth: 1,
            },
          },
          legends: {
            title: {
              text: {
                fontSize: 11,
                fill: theme.palette.text.primary,
              },
            },
            text: {
              fontSize: 11,
              fill: theme.palette.text.primary,
            },
            ticks: {
              line: {},
              text: {
                fontSize: 10,
                fill: theme.palette.text.primary,
              },
            },
          },
          annotations: {
            text: {
              fontSize: 13,
              fill: theme.palette.text.primary,
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
            link: {
              stroke: "#000000",
              strokeWidth: 1,
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
            outline: {
              stroke: "#000000",
              strokeWidth: 2,
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
            symbol: {
              fill: "#000000",
              outlineWidth: 2,
              outlineColor: "#ffffff",
              outlineOpacity: 1,
            },
          },
          tooltip: {
            container: {
              background: theme.palette.background.default,
              color: theme.palette.text.primary,
              fontSize: 12,
            },
            basic: {},
            chip: {},
            table: {},
            tableCell: {},
            tableCellValue: {},
          },
        }}
        margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
        yScale={{ type: 'linear', min: 'auto', max: 'auto', stacked: true, reverse: false }}
        axisBottom={{ legend: isDashboard ? null :  'Transportation', legendOffset: 36 }}
        axisLeft={{ legend: isDashboard ? null : 'Count', legendOffset: -50 }}
        pointSize={10}
        pointColor={{ theme: 'background' }}
        pointBorderWidth={2}
        pointBorderColor={{ from: 'seriesColor' }}
        pointLabelYOffset={-12}
        enableTouchCrosshair={true}
        useMesh={true}
        legends={[
            {
                anchor: 'bottom-right',
                direction: 'column',
                translateX: 100,
                itemWidth: 80,
                itemHeight: 22,
                symbolShape: 'circle'
            }
        ]}
    />


</Box>
    )
}
export default LineChart;