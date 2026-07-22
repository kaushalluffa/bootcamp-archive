import { Search } from "@mui/icons-material";
import { Grid, TextField, Typography } from "@mui/material";

function ChatsHeader() {
  return (
    <Grid container flexDirection={"column"} gap={2} p={2}>
      <Grid item>
        <Typography variant="h5" fontWeight={600}>
          Messages
        </Typography>
      </Grid>
      <Grid item>
        <TextField
          size="small"
          fullWidth
          value={""}
          placeholder="Search"
          InputProps={{ startAdornment: <Search /> }}
        />
      </Grid>
    </Grid>
  );
}

export default ChatsHeader;
