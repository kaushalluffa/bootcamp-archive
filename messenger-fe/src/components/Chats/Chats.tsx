import { Grid, Paper, useTheme, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import useDebounced from "../../utilities/useDebounced";
import { useNavigate } from "react-router-dom";
import {
  useSubscriptionContext,
  useActiveConversation,
} from "../../SubscriptionContext";
import { getAccessToken } from "../../utilities/getAccessToken";
import Navigation from "../Navigation/Navigation";
import ChatsHeader from "../ChatsHeader/ChatsHeader";
import ChatsList from "../ChatsList/ChatsList";
import MessagesScreen from "../MessagesScreen/MessagesScreen";
import CreateChatModal from "../CreateChatModal/CreateChatModal";
import useGetConversations from "../../hooks/getConversations";
import subscribeToMoreConversation from "../../hooks/subscribeToMoreConversations";
import useGetUsers from "../../hooks/getUsers";
import useCreateConversation from "../../hooks/createConversation";

function Chats() {
  const theme = useTheme();
  const navigate = useNavigate();
  const messages = useSubscriptionContext();
  const { conversationId, setConversationId, loggedUserInfo } =
    useActiveConversation();
  useEffect(() => {
    if (!getAccessToken()) {
      navigate("/login");
    }
    //eslint-disable-next-line
  }, []);

  const [openModal, setOpenModal] = useState<boolean>(false);
  //eslint-disable-next-line
  const [searchUser, setSearchUser] = useState<string>("");
  //eslint-disable-next-line
  const [page] = useState(1);
  //eslint-disable-next-line
  const [limit] = useState(10);
  const { getUsers, getUsersData } = useGetUsers();
  const { createConversation, createConversationLoading } =
    useCreateConversation();
  //eslint-disable-next-line
  const [conversations, setConversations] = useState<any>([]);
  const {
    getConversations,
    getConversationsData,
    getConversationsError,
    getConversationsLoading,
    subscribeToMore,
  } = useGetConversations();

  useEffect(() => {
    if (getAccessToken()) {
      subscribeToMoreConversation(subscribeToMore);
    }
    //eslint-disable-next-line
  }, []);
  useEffect(() => {
    if (getAccessToken()) {
      getConversations();
    }
    //eslint-disable-next-line
  }, []);
  useEffect(() => {
    if (
      !getConversationsLoading &&
      !getConversationsError &&
      getConversationsData &&
      getConversationsData?.getConversationsOfUserId &&
      getConversationsData?.getConversationsOfUserId?.conversations &&
      getConversationsData?.getConversationsOfUserId?.conversations?.length > 0
    ) {
      setConversations(
        getConversationsData?.getConversationsOfUserId?.conversations
      );
    } else {
      setConversations([]);
    }
  }, [getConversationsData, getConversationsError, getConversationsLoading]);
  //eslint-disable-next-line
  const [users, setUsers] = useState<any>([]);
  //eslint-disable-next-line
  const [addedUsers, setAddedUsers] = useState<any>([]);
  function handleUserSearch() {
    getUsers({ variables: { page: page, limit: limit, search: searchUser } });
  }
  const debouncedSearchUser = useDebounced(searchUser, 500);
  useEffect(() => {
    if (openModal) {
      handleUserSearch();
    }
    //eslint-disable-next-line
  }, [debouncedSearchUser, openModal]);

  useEffect(() => {
    if (getUsersData) {
      setUsers(getUsersData?.getUsers?.users);
    }
  }, [getUsersData]);

  //eslint-disable-next-line
  const [messageBody, setMessageBody] = useState<any>("");

  useEffect(() => {
    if (conversationId) {
      setConversationId(conversationId);
    }
    if (!conversationId) {
      setConversationId("");
    }
    //eslint-disable-next-line
  }, [conversationId]);
  return (
    <>
      <Grid container>
        <Navigation />
        <Grid
          item
          display="flex"
          component={Paper}
          xs={12}
          sm={4}
          md={2.5}
          height={"100vh"}
          flexDirection={"column"}
          borderRight={`1px solid ${theme.messenger.primary}`}
        >
          <ChatsHeader />

          <ChatsList
            conversations={conversations}
            setConversationId={setConversationId}
            loggedUserInfo={loggedUserInfo}
          />
        </Grid>
        {conversationId ? (
          <MessagesScreen
            messages={messages}
            loggedUserInfo={loggedUserInfo}
            messageBody={messageBody}
            setMessageBody={setMessageBody}
            conversations={conversations}
            conversationId={conversationId}
          />
        ) : (
          <Grid
            item
            display="flex"
            width="100%"
            justifyContent={"center"}
            alignItems={"center"}
            xs={12}
            height={"100vh"}
            sm={8}
            md={9}
            flexDirection={"column"}
            gap={1}
            sx={{ position: "relative" }}
          >
            <Typography variant="h5">
              Click or create a chat to start!
            </Typography>
          </Grid>
        )}
      </Grid>

      {openModal && (
        <CreateChatModal
          openModal={openModal}
          setOpenModal={setOpenModal}
          searchUser={searchUser}
          setSearchUser={setSearchUser}
          users={users}
          addedUsers={addedUsers}
          setAddedUsers={setAddedUsers}
          createConversationLoading={createConversationLoading}
          loggedUserInfo={loggedUserInfo}
          createConversation={createConversation}
        />
      )}
    </>
  );
}

export default Chats;
