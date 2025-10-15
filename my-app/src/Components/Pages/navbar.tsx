import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MoreIcon from "@mui/icons-material/MoreVert";
import logo from "../../assets/Logo.png";
import "./navbar.css";
import { useNavigate } from "react-router-dom"; 


export default function Navbar() {

  const [mobileMoreAnchorEl, setMobileMoreAnchorEl] =
    React.useState<null | HTMLElement>(null);
    const navigate = useNavigate();
   


  const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);


  const handleMobileMenuClose = () => {
    setMobileMoreAnchorEl(null);
  };

 
  const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMobileMoreAnchorEl(event.currentTarget);
  };

  const menuId = "primary-search-account-menu";


  const mobileMenuId = "primary-search-account-menu-mobile";
  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMoreAnchorEl}
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      id={mobileMenuId}
      keepMounted
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={isMobileMenuOpen}
      onClose={handleMobileMenuClose}
    >
      <MenuItem>
        <IconButton size="large" color="inherit">
          <SearchIcon />
        </IconButton>
        <p>Search</p>
      </MenuItem>
      <MenuItem>
        <IconButton size="large" color="inherit">
          <PersonIcon />
        </IconButton>
        <p>Profile</p>
      </MenuItem>
      <MenuItem>
        <IconButton size="large" color="inherit">
          <ShoppingCartIcon />
        </IconButton>
        <p>Cart</p>
      </MenuItem>
    </Menu>
  );
   const navItems = [
    { label: "HOME", id: "home" },
    { label: "SERVICES", id: "services" },
    { label: "PRODUCTS", id: "products" },
    { label: "WATCHES", id: "watches" },
    { label: "SALE", id: "sale" },
    { label: "GROCERIES", id: "grocery" },
    { label: "PAGES", id: "pages" },
    { label: "GETPRO", id: "getpro" },
  ];

  const handleScroll = (id: string) => {
      if (id === "grocery") {
      navigate("/home/grocery"); 
       window.scrollTo({ top: 0, behavior: "smooth" });
      }
     else if(id==="home"){
      navigate("/home")
       window.scrollTo({ top: 0, behavior: "smooth" });

    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    
  };
}
 const handleAddCart=()=>{
     navigate("/home/addcart"); 
 }


  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar 
        sx={{
          backgroundColor: "white",
          color: "grey",
          boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
          position: "-webkit-sticky"
          
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            maxWidth: "1200px",
            margin: "0 auto",
            width: "100%",
          }}
        >
          {/* Logo */}
          <Typography variant="h6" noWrap component="div" sx={{ display: "flex", alignItems: "center" }}>
            <img src={logo} alt="logo" style={{ maxWidth: "120px", height: "auto" }} />
          </Typography>

          {/* Navigation Links - Hidden on small screens */}
           <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: "30px",
              fontWeight: "500",
              color: "#333",
            }}
          >
            {navItems.map((item) => (
              <Typography
                key={item.id}
                sx={{
                  cursor: "pointer",
                  "&:hover": { color: "#4fb1f3ff" },
                }}
                onClick={() => handleScroll(item.id)}
              >
                {item.label}
              </Typography>
            ))}
          </Box>

          {/* Icons for Desktop */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: "10px" }}>
            <IconButton size="large" color="inherit">
              <SearchIcon />
            </IconButton>
            <IconButton size="large" color="inherit">
              <PersonIcon />
            </IconButton>
            <IconButton
              size="large"
              edge="end"
              aria-controls={menuId}
              aria-haspopup="true"
              onClick={handleAddCart}
              color="inherit"
            >
            
              <ShoppingCartIcon />
            </IconButton>
          </Box>

          {/* Mobile Menu Button */}
          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="show more"
              aria-controls={mobileMenuId}
              aria-haspopup="true"
              onClick={handleMobileMenuOpen}
              color="inherit"
            >
              <MoreIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      {renderMobileMenu}
     
    </Box>
  );
}
