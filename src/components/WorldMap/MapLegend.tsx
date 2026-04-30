import Box from "@mui/material/Box";
import { MapColor } from "../../constants/colors";
import React from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { formatOffset } from "../../utils/time";

interface Props {
  selectedOffset: number;
}

export const MapLegend: React.FC<Props> = ({ selectedOffset }) => (
  <Stack spacing={1}>
    <Stack direction="row" spacing={3}>
      <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            width: 10,
            height: 10,
            borderRadius: 0.5,
            flexShrink: 0,
            bgcolor: MapColor.Selected,
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        />
        <Typography
          variant="caption"
          sx={{
            fontSize: "0.58rem",
            letterSpacing: "0.1em",
            textTransform: "capitalize",
          }}
        >
          Selected {formatOffset(selectedOffset)}
        </Typography>
      </Stack>
      <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            width: 10,
            height: 10,
            borderRadius: 0.5,
            flexShrink: 0,
            bgcolor: MapColor.Adjacent,
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        />
        <Typography
          variant="caption"
          sx={{
            fontSize: "0.58rem",
            letterSpacing: "0.1em",
            textTransform: "capitalize",
          }}
        >
          Adjacent &plusmn;1h
        </Typography>
      </Stack>
      <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            width: 10,
            height: 10,
            borderRadius: 0.5,
            flexShrink: 0,
            bgcolor: MapColor.Far,
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        />
        <Typography
          variant="caption"
          sx={{
            fontSize: "0.58rem",
            letterSpacing: "0.1em",
            textTransform: "capitalize",
          }}
        >
          Other
        </Typography>
      </Stack>
    </Stack>
    <Stack direction="row" spacing={3}>
      <Typography
        variant="caption"
        sx={{
          fontSize: "0.52rem",
          letterSpacing: "0.1em",
          textTransform: "capitalize",
        }}
      >
        scroll to zoom
      </Typography>
      <Typography
        variant="caption"
        sx={{
          fontSize: "0.52rem",
          letterSpacing: "0.1em",
          textTransform: "capitalize",
        }}
      >
        click country to select
      </Typography>
      <Typography
        variant="caption"
        sx={{
          fontSize: "0.52rem",
          letterSpacing: "0.1em",
          textTransform: "capitalize",
        }}
      >
        countries spanning multiple zones show their capital&apos;s timezone
      </Typography>
    </Stack>
  </Stack>
);
