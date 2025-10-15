import { Box, Typography } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { MdHighQuality } from "react-icons/md";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import LocalPoliceOutlinedIcon from "@mui/icons-material/LocalPoliceOutlined";

function Service() {
  return (
    <Box
      id="services"
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: 3,
        mt: 8,
        // "@media (max-width:600px)": {
        //   flexDirection: "column",
        //   gap: 2,
        // },
        // "@media (min-width:601px) and (max-width:900px)": {
        //   flexDirection: "row",
        //   gap: 3,
        // },
      }}
    >
      <Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            maxWidth: "100%",
          }}
        >
          <ShoppingCartOutlinedIcon sx={{ color: "#4fb1f3ff" }} />
          <Typography
            variant="subtitle1"
            sx={{
              color: "Darkblack",
              fontSize: "25px",
            }}
          >
            Free delivery
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" fontSize="20px">
          Consectetur adipi elit lorem ipsum dolor sit amet.
        </Typography>
      </Box>

      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <MdHighQuality style={{ color: "#4fb1f3ff" }} />
          <Typography
            variant="subtitle1"
            sx={{
              color: "Darkblack",
              fontSize: "25px",
            }}
          >
            Quality guarantee
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" fontSize="20px">
          Dolor sit amet orem ipsu mcons ectetur adipi elit.
        </Typography>
      </Box>
      <Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <LocalOfferOutlinedIcon sx={{ color: "#4fb1f3ff" }} />
          <Typography
            variant="subtitle1"
            sx={{
              color: "Darkblack",
              fontSize: "25px",
            }}
          >
            Daily offers
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" fontSize="20px">
          Amet consectetur adipi elit loreme ipsum dolor sit.
        </Typography>
      </Box>
      <Box>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <LocalPoliceOutlinedIcon sx={{ color: "#4fb1f3ff" }} />
          <Typography
            variant="subtitle1"
            sx={{
              color: "Darkblack",
              fontSize: "25px",
            }}
          >
            100% secure payment
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" fontSize="20px">
          Rem Lopsum dolor sit amet, consectetur adipi elit.
        </Typography>
      </Box>
    </Box>
  );
}

export default Service;
