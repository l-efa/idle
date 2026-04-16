import { Box } from "@mui/material";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <>
      <Box>
        <p>404 not found</p>
        <Link to="/">Homepage</Link>
      </Box>
    </>
  );
};

export default NotFound;
