import GitHubIcon from "@mui/icons-material/GitHub";
import { AppBar, Box, IconButton, Toolbar } from "@mui/material";
import Link from "next/link";
import { REPOSITORY_URL } from "../../constants/url";
import Logo from "./Logo";

const MenuBar = () => {
  return (
    <>
      <AppBar sx={{ backgroundColor: "#fff" }} elevation={1}>
        <Toolbar variant="dense">
          <Logo />
          <Box sx={{ flexGrow: 1 }} />
          <Link href={REPOSITORY_URL} target="_blank">
            <IconButton size="large">
              <GitHubIcon />
            </IconButton>
          </Link>
        </Toolbar>
      </AppBar>
      <Toolbar />
    </>
  );
};

export default MenuBar;
