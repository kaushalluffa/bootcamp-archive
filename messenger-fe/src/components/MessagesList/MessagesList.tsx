import { Grid, Typography, useTheme } from "@mui/material";
import { useEffect, useRef } from "react";
//eslint-disable-next-line
function MessagesList({ messages, loggedUserInfo }: any) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const theme = useTheme();
  useEffect(() => {
    if (!messagesEndRef.current || !messages) return;
    messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages, messagesEndRef]);
  return (
    <Grid px={3} item width="100%" minHeight="80%" overflow={"scroll"}>
      <Grid item display="flex" width="100%" flexDirection="column">
        {messages &&
          messages?.length > 0 &&
          //eslint-disable-next-line
          messages?.map((message: any, i: number) => (
            <Grid
              ref={i === messages?.length - 1 ? messagesEndRef : null}
              mb={1}
              key={message?.id}
              item
              xs={
                message?.body?.length <= 30
                  ? 2
                  : message?.body?.length <= 120
                  ? 3
                  : 6
              }
              alignSelf={
                message?.sentByUserId === loggedUserInfo?.userId
                  ? "flex-end"
                  : "flex-start"
              }
            >
              <Typography
                variant="body1"
                sx={{
                  bgcolor: theme.messenger.celadon,
                  borderRadius: "20px",
                }}
                px={2}
                py={1}
                flexWrap={"wrap"}
              >
                {message?.body}
              </Typography>
            </Grid>
          ))}
      </Grid>
    </Grid>
  );
}

export default MessagesList;
