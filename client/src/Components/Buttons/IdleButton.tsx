import { Button } from "@mui/material";
import type { ButtonProps } from "@mui/material";

const IdleButton: React.FC<ButtonProps> = (props) => {
  return (
    <Button
      {...props}
      variant="contained"
      color="primary"
      sx={{
        textTransform: "none",
        borderRadius: 10,
        px: { xs: 2, sm: 3, md: 4 },
        py: { xs: 0.75, sm: 1, md: 1.25 },
        fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" },
        ...props.sx, // allows overrides
      }}
    />
  );
};

export default IdleButton;
