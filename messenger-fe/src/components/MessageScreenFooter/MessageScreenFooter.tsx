import {
  Grid,
  Paper,
  IconButton,
  TextField,
  CircularProgress,
  Avatar,
} from "@mui/material";
import { AttachFile, Send } from "@mui/icons-material";
import useSendMessageToUserId from "../../hooks/sendMessageToUserId";
import handleSendMessageToUserId from "../../hooks/handleSendMessageToUserId";

function MessageScreenFooter({
  messageBody,
  setMessageBody,
  conversations,
  conversationId,
  loggedUserInfo,
}: //eslint-disable-next-line
any) {
  const { sendMessageToUserId, sendMessageToUserIdLoading } =
    useSendMessageToUserId();
  return (
    <Grid
      item
      display="flex"
      alignItems="center"
      justifyContent={"space-between"}
      component={Paper}
      p={1.5}
      xs={12}
      gap={2}
    >
      <IconButton>
        <AttachFile />
      </IconButton>
      <TextField
        value={messageBody}
        //eslint-disable-next-line
        onChange={(e: any) => {
          setMessageBody(e.target.value);
        }}
        multiline
        fullWidth
        maxRows={2}
        variant="outlined"
        sx={{ color: "white" }}
        size="small"
        placeholder="Type to send message"
        onKeyDown={(event) => {
          if (
            event?.shiftKey &&
            (event?.key === "Enter" || event.keyCode === 13)
          ) {
            return;
          }
          if (
            (event?.key === "Enter" || event.keyCode === 13) &&
            (!sendMessageToUserIdLoading || messageBody?.trim("")?.length >= 1)
          ) {
            handleSendMessageToUserId(
              sendMessageToUserId,
              conversations,
              conversationId,
              loggedUserInfo,
              messageBody,
              setMessageBody
            );
          }
        }}
        InputProps={{
          endAdornment: (
            <IconButton
              disabled={
                sendMessageToUserIdLoading || messageBody?.trim("")?.length <= 0
              }
              onClick={() => {
                handleSendMessageToUserId(
                  sendMessageToUserId,
                  conversations,
                  conversationId,
                  loggedUserInfo,
                  messageBody,
                  setMessageBody
                );
              }}
            >
              {sendMessageToUserIdLoading ? (
                <CircularProgress size={20} />
              ) : (
                <Send />
              )}
            </IconButton>
          ),
        }}
      />
      <Avatar src="" />
    </Grid>
  );
}

export default MessageScreenFooter;
