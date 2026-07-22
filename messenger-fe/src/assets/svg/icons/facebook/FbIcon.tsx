import fb48 from "./48.svg";
import fb96 from "./96.svg";
import fb144 from "./144.svg";
import fb244 from "./244.svg";

function FbIcon({
  variant,
  width = 40,
  height = 40,
}: {
  variant: number;
  width?: number;
  height?: number;
}) {
  return variant === 48 ? (
    <img src={fb48} width={width} height={height} alt="fb icon" />
  ) : variant === 96 ? (
    <img src={fb96} width={width} height={height} alt="fb icon" />
  ) : variant === 144 ? (
    <img src={fb144} width={width} height={height} alt="fb icon" />
  ) : (
    <img src={fb244} width={width} height={height} alt="fb icon" />
  );
}

export default FbIcon;
