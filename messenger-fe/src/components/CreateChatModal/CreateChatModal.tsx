import { Add, Check } from "@mui/icons-material";
import {
  Avatar,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import handleCreateConversation from "../../hooks/handleCreateConversation";

function CreateChatModal({
  openModal,
  setOpenModal,
  searchUser,
  setSearchUser,
  users,
  addedUsers,
  setAddedUsers,
  createConversationLoading,
  loggedUserInfo,
  createConversation,
}: //eslint-disable-next-line
any) {
  return (
    <Dialog
      open={openModal}
      onClose={() => {
        setOpenModal(false);
      }}
      maxWidth="xs"
    >
      <DialogTitle>Search for users to create a conversations</DialogTitle>
      <DialogContent>
        <Grid container flexDirection={"column"} gap={1} overflow={"scroll"}>
          <TextField
            value={searchUser}
            onChange={(e) => setSearchUser(e.target.value)}
            size="small"
            placeholder="Enter user's email"
          />
          <Grid item display="flex" width="100%" flexDirection="column" gap={1}>
            {users &&
              users?.length > 0 &&
              //eslint-disable-next-line
              users?.map((user: any) => (
                <Grid
                  key={user?.id}
                  item
                  display="flex"
                  width={"100%"}
                  justifyContent={"space-between"}
                  alignItems="center"
                >
                  <Grid item display="flex" gap={1} alignItems="center">
                    <Avatar src="" />
                    <Grid item>
                      <Typography>{user?.name || "N/A"}</Typography>
                      <Typography>{user?.email || "N/A"}</Typography>
                    </Grid>
                  </Grid>
                  <Button
                    disabled={Boolean(
                      addedUsers?.find(
                        //eslint-disable-next-line
                        (item: any) => item?.id === user?.id
                      )?.id
                    )}
                    variant="text"
                    startIcon={
                      addedUsers?.find(
                        //eslint-disable-next-line
                        (item: any) => item?.id === user?.id
                      )?.id ? (
                        <Check />
                      ) : (
                        <Add />
                      )
                    }
                    onClick={() =>
                      //eslint-disable-next-line
                      setAddedUsers((prev: any) => {
                        if (
                          //eslint-disable-next-line
                          prev?.find((item: any) => item?.id === user?.id)
                        ) {
                          return prev?.filter(
                            //eslint-disable-next-line
                            (item: any) => item?.id !== user?.id
                          );
                        } else {
                          return [...prev, user];
                        }
                      })
                    }
                  >
                    {addedUsers?.find(
                      //eslint-disable-next-line
                      (item: any) => item?.id === user?.id
                    )
                      ? "Added"
                      : "Add"}
                  </Button>
                </Grid>
              ))}
          </Grid>
          <Grid item display="flex" flexWrap={"wrap"}>
            {addedUsers &&
              addedUsers?.length > 0 &&
              //eslint-disable-next-line
              addedUsers?.map((user: any) => (
                <Chip
                  key={user?.id}
                  label={user?.email}
                  onDelete={() => {
                    //eslint-disable-next-line
                    setAddedUsers((prev: any) =>
                      //eslint-disable-next-line
                      prev?.filter((item: any) => item?.id !== user?.id)
                    );
                  }}
                />
              ))}
          </Grid>
          <Button
            disabled={createConversationLoading || addedUsers?.length <= 0}
            variant="contained"
            onClick={() => {
              handleCreateConversation(
                addedUsers,
                createConversation,
                loggedUserInfo,
                setAddedUsers,
                setOpenModal
              );
            }}
            startIcon={
              createConversationLoading ? <CircularProgress size={20} /> : null
            }
          >
            Start chat
          </Button>
        </Grid>
      </DialogContent>
    </Dialog>
  );
}

export default CreateChatModal;
