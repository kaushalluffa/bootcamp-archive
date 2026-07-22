import x50 from "./50.svg";
import x100 from "./100.svg";
import x150 from "./150.svg";
import x250 from "./250.svg";
import x500 from "./500.svg";

function XIcon({
  variant,
  width = 40,
  height = 40,
}: {
  variant: number;
  width?: number;
  height?: number;
}) {
  return variant === 50 ? (
    <img src={x50} width={width} height={height} alt="x icon" />
  ) : variant === 100 ? (
    <img src={x100} width={width} height={height} alt="x icon" />
  ) : variant === 150 ? (
    <img src={x150} width={width} height={height} alt="x icon" />
  ) : variant === 250 ? (
    <img src={x250} width={width} height={height} alt="x icon" />
  ) : (
    <img src={x500} width={width} height={height} alt="x icon" />
  );
}

export default XIcon;
