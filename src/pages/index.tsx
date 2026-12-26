import type { NextPage } from "next";
import Login from "../components/login/Login";
import { Fade } from "@mui/material";

const IndexPage: NextPage = () => {
  return (
    <Fade in>
      <div>
        <Login />
      </div>
    </Fade>
  );
};

export default IndexPage;
