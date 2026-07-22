import instagram48 from "./48.svg";
import instagram96 from "./96.svg";
import instagram144 from "./144.svg";
import instagram240 from "./240.svg";

function InstagramIcon({
  variant,
  width = 40,
  height = 40,
}: {
  variant: number;
  width?: number;
  height?: number;
}) {
  return variant === 48 ? (
    <img src={instagram48} alt="instagram icon" width={width} height={height} />
  ) : variant === 96 ? (
    <img src={instagram96} width={width} height={height} alt="instagram icon" />
  ) : variant === 144 ? (
    <img
      src={instagram144}
      width={width}
      height={height}
      alt="instagram icon"
    />
  ) : (
    <img
      src={instagram240}
      width={width}
      height={height}
      alt="instagram icon"
    />
  );
}

export default InstagramIcon;
