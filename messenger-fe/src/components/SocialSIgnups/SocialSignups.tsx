import { Grid } from "@mui/material";
import SocialButton from "../SocialButton/SocialButton";
// import FbIcon from "../../assets/svg/icons/facebook/FbIcon";
import { SocialButtonProps } from "../componentTypes";
import GoogleIcon from "../../assets/svg/icons/google/GoogleIcon";
// import XIcon from "../../assets/svg/icons/x/XIcon";
// import InstagramIcon from "../../assets/svg/icons/instagram/InstagramIcon";

function SocialSignups({
  handleGoogleOnClick,
  isLoginPage = false,
}: {
  handleGoogleOnClick: () => void;
  isLoginPage?: boolean;
}) {
  const socialButtonMap = [
    // {
    //   icon: <FbIcon variant={48} />,
    //   text: "Sign up with Facebook",
    // },
    {
      icon: <GoogleIcon variant={48} />,
      text: isLoginPage ? "Continue with google" : "Sign up with Google",
      onClick: handleGoogleOnClick,
    },
    // {
    //   icon: <XIcon variant={50} />,
    //   text: "Sign up with Twitter",
    // },
    // {
    //   icon: <InstagramIcon variant={48} />,
    //   text: "Sign up with Instagram",
    // },
  ];
  return (
    <Grid container flexDirection={"column"} gap={2}>
      {socialButtonMap?.map(({ icon, text, onClick }: SocialButtonProps) => (
        <SocialButton key={text} icon={icon} text={text} onClick={onClick} />
      ))}
    </Grid>
  );
}

export default SocialSignups;
