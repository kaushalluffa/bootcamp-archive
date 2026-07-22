import { Grid } from "@mui/material";
import MessageScreenHeader from "../MessageScreenHeader/MessageScreenHeader";
import MessagesList from "../MessagesList/MessagesList";
import MessageScreenFooter from "../MessageScreenFooter/MessageScreenFooter";

function MessagesScreen({
  messages,
  loggedUserInfo,
  messageBody,
  setMessageBody,
  conversations,
  conversationId,
}: //eslint-disable-next-line
any) {
  return (
    <Grid
      item
      xs={8}
      height={"100vh"}
      display="flex"
      sm={8}
      md={9}
      flexDirection={"column"}
      gap={1}
    >
      <MessageScreenHeader />
      <MessagesList messages={messages} loggedUserInfo={loggedUserInfo} />

      <MessageScreenFooter
        messageBody={messageBody}
        setMessageBody={setMessageBody}
        conversations={conversations}
        conversationId={conversationId}
        loggedUserInfo={loggedUserInfo}
      />
    </Grid>
  );
}

export default MessagesScreen;
