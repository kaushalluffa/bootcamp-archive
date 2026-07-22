import { CircularProgress, Grid } from "@mui/material";

function GlobalLoader() {
  return (
    <Grid
      container
      justifyContent={"center"}
      alignItems="center"
      width={"100%"}
      height="100vh"
    >
      <CircularProgress size={40} />
    </Grid>
  );
}

export default GlobalLoader;
