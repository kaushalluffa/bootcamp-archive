import {
  Avatar,
  Grid,
  Typography,
  IconButton,
  Paper,
  Badge,
} from "@mui/material";
import { MoreVert } from "@mui/icons-material";
//eslint-disable-next-line
function ChatItem({ conversation, setConversationId, loggedUserInfo }: any) {
  return (
    <Grid
      item
      display="flex"
      flexDirection="column"
      width={"100%"}
      p={2}
      key={conversation?.id}
      onClick={() => {
        setConversationId(conversation?.id);
      }}
      sx={{ cursor: "pointer" }}
      component={Paper}
      variant="outlined"
    >
      <Grid
        item
        display="flex"
        width="100%"
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Grid item xs={8} display="flex" alignItems={"center"} gap={2}>
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            variant="dot"
          >
            <Avatar alt="Remy Sharp" src="../../assets/react.svg" />
          </Badge>
          <Grid item display={"flex"} flexDirection="column">
            <Typography variant="body1" fontWeight={600}>
              {conversation?.participants?.find(
                //eslint-disable-next-line
                (p: any) => p?.userId !== loggedUserInfo?.userId
              )?.email || "N/A"}
            </Typography>
            <Typography variant="body1" fontWeight={300}>
              {conversation?.latestMessage
                ? conversation?.latestMessage
                : "No new messages."}
            </Typography>
          </Grid>
        </Grid>
        <Grid item xs={1}>
          <IconButton>
            <MoreVert />
          </IconButton>
        </Grid>
      </Grid>
    </Grid>
  );
}

export default ChatItem;
