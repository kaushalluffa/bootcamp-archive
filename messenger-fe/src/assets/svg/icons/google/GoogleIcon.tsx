import google48 from "./48.svg";
import google96 from "./96.svg";
import google144 from "./144.svg";
import google240 from "./240.svg";
import google480 from "./480.svg";

function GoogleIcon({
  variant,
  width = 40,
  height = 40,
}: {
  variant: number;
  width?: number;
  height?: number;
}) {
  return variant === 48 ? (
    <img src={google48} width={width} height={height} alt="google icon" />
  ) : variant === 96 ? (
    <img src={google96} width={width} height={height} alt="google icon" />
  ) : variant === 144 ? (
    <img src={google144} width={width} height={height} alt="google icon" />
  ) : variant === 240 ? (
    <img src={google240} width={width} height={height} alt="google icon" />
  ) : (
    <img src={google480} width={width} height={height} alt="google icon" />
  );
}

export default GoogleIcon;
