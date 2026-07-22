import { Grid } from "@mui/material";
import ChatItem from "../ChatItem/ChatItem";
//eslint-disable-next-line
function ChatsList({ conversations, setConversationId, loggedUserInfo }: any) {
  return (
    <Grid item display="flex" flexDirection="column" height={"100%"}>
      {conversations &&
        conversations?.length > 0 &&
        //eslint-disable-next-line
        conversations?.map((conversation: any) => (
          <ChatItem
            key={conversation?.id}
            conversation={conversation}
            setConversationId={setConversationId}
            loggedUserInfo={loggedUserInfo}
          />
        ))}
    </Grid>
  );
}

export default ChatsList;
