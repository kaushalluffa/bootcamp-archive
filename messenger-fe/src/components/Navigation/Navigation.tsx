import { Chat, Logout, Settings, VideoChat } from "@mui/icons-material";
import { Avatar, Grid, IconButton, useTheme } from "@mui/material";
import { useState } from "react";

function Navigation() {
  const theme = useTheme();
  const [selectedOption, setSelectedOption] = useState<"chat" | "video-chat">(
    "chat"
  );
  return (
    <Grid
      container
      item
      flexDirection={"column"}
      justifyContent={"space-between"}
      xs={0.5}
      alignItems={"center"}
      py={2}
      color={theme.messenger.primary}
      borderRight={`1px solid ${theme.messenger.primary}`}
    >
      <Grid container flexDirection={"column"} gap={2} alignItems={"center"}>
        <Grid item>Logo</Grid>
        <Grid item>
          <Avatar />
        </Grid>
        <Grid
          item
          p={0.5}
          bgcolor={selectedOption === "chat" ? theme.messenger.primary : ""}
          color={
            selectedOption === "chat"
              ? theme.messenger.afWhite
              : theme.messenger.primary
          }
          borderRadius={selectedOption === "chat" ? "50%" : ""}
        >
          <IconButton
            color={"inherit"}
            onClick={() => {
              setSelectedOption("chat");
            }}
          >
            <Chat />
          </IconButton>
        </Grid>
        <Grid
          item
          p={0.5}
          bgcolor={
            selectedOption === "video-chat" ? theme.messenger.primary : ""
          }
          color={
            selectedOption === "video-chat"
              ? theme.messenger.afWhite
              : theme.messenger.primary
          }
          borderRadius={selectedOption === "video-chat" ? "50%" : ""}
        >
          <IconButton
            color="inherit"
            onClick={() => {
              setSelectedOption("video-chat");
            }}
          >
            <VideoChat />
          </IconButton>
        </Grid>
      </Grid>
      <Grid container flexDirection="column" gap={2} alignItems={"center"}>
        <Grid item>
          <IconButton>
            <Settings />
          </IconButton>
        </Grid>
        <Grid item>
          <IconButton>
            <Logout />
          </IconButton>
        </Grid>
      </Grid>
    </Grid>
  );
}

export default Navigation;
