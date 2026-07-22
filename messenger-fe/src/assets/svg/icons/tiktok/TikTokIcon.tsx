import tiktok48 from "./48.svg";
import tiktok96 from "./96.svg";
import tiktok144 from "./144.svg";
import tiktok240 from "./240.svg";
import tiktok480 from "./480.svg";

function TikTokIcon({
  variant,
  width = 40,
  height = 40,
}: {
  variant: number;
  width?: number;
  height?: number;
}) {
  return variant === 48 ? (
    <img src={tiktok48} width={width} height={height} alt="tiktok icon" />
  ) : variant === 96 ? (
    <img src={tiktok96} width={width} height={height} alt="tiktok icon" />
  ) : variant === 144 ? (
    <img src={tiktok144} width={width} height={height} alt="tiktok icon" />
  ) : variant === 240 ? (
    <img src={tiktok240} width={width} height={height} alt="tiktok icon" />
  ) : (
    <img src={tiktok480} width={width} height={height} alt="tiktok icon" />
  );
}

export default TikTokIcon;
