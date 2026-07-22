import { Avatar, Grid, Typography, useTheme, IconButton } from '@mui/material';
import { MoreVert } from '@mui/icons-material';

function MessageScreenHeader() {
  const theme = useTheme();
  return (
    <Grid
      item
      width="100%"
      display="flex"
      alignItems={"center"}
      justifyContent={"space-between"}
      borderBottom={`1px solid ${theme.messenger.primary}`}
    >
      <Grid item display="flex" gap={1} alignItems="center" p={2}>
        <Avatar src="" />
        <Grid item>
          <Typography variant="body1">Name</Typography>
          <Typography
            variant="caption"
            color={"white"}
            sx={{ color: theme.messenger.primary }}
          >
            Online
          </Typography>
        </Grid>
      </Grid>
      <IconButton>
        <MoreVert color="inherit" />
      </IconButton>
    </Grid>
  );
}

export default MessageScreenHeader;
