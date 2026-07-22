import { Button } from "@mui/material";
import { SocialButtonProps } from "../componentTypes";

function SocialButton({ icon, text, onClick }: SocialButtonProps) {
  return (
    <Button
      size="small"
      sx={{ borderRadius: 4 }}
      variant="outlined"
      startIcon={icon}
      onClick={onClick}
    >
      {text}
    </Button>
  );
}

export default SocialButton;
