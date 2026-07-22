/* eslint-disable react-refresh/only-export-components */
import { useLazyQuery } from "@apollo/client";
import { createContext, useContext, useEffect, useState } from "react";
import { MESSAGE_UPDATE } from "./apollo/subscriptions/subscriptions";
import { client } from "./apollo/clients/clients";
import { GET_MESSAGES_FOR_CONVERSATION } from "./apollo/queries/queries";
import jwtDecode from "jwt-decode";
import { getAccessToken } from "./utilities/getAccessToken";

//eslint-disable-next-line
export const loggedUserInfo: any = getAccessToken()
  ? jwtDecode(getAccessToken() as string)
  : null;
//eslint-disable-next-line
const SubscriptionContext = createContext<any>(null);
//eslint-disable-next-line
const ActiveConversationContext = createContext<any>(null);
export function useSubscriptionContext() {
  return useContext(SubscriptionContext);
}
export function useActiveConversation() {
  return useContext(ActiveConversationContext);
}
//eslint-disable-next-line
export function SubscriptionProvider({ children }: any) {
  // const { data: messageUpdateData } = useSubscription(MESSAGE_UPDATE, {
  //   client: client,
  //   fetchPolicy: "network-only",
  // });
  // console.log(messageUpdateData, "messageUpdateData");
  const [conversationId, setConversationId] = useState<string>("");
  //eslint-disable-next-line
  const [messages, setMessages] = useState<any>([]);
  const [
    getMessages,
    {
      data: getMessagesData,
      loading: getMessagesLoading,
      error: getMessagesError,
      subscribeToMore,
    },
  ] = useLazyQuery(GET_MESSAGES_FOR_CONVERSATION, {
    client: client,
    fetchPolicy: "network-only",
  });
  useEffect(() => {
    if (conversationId) {
      getMessages({
        variables: {
          conversationId: conversationId,
          page: 1,
          limit: 50,
        },
      });
    }
    //eslint-disable-next-line
  }, [conversationId]);
  function subscribeToMoreMessages() {
    subscribeToMore({
      document: MESSAGE_UPDATE,
      variables: { conversationId: conversationId },

      //eslint-disable-next-line
      updateQuery: (prev: any, { subscriptionData }: any) => {
        if (!subscriptionData) {
          return prev;
        } else {
          const newMessage = subscriptionData?.data?.messageUpdate;
          return Object.assign({}, prev, {
            getMessagesForConversation: {
              __typename: "GetMessagesForConversations",
              messages:
                prev?.getMessagesForConversation?.messages &&
                prev?.getMessagesForConversation?.messages?.length > 0
                  ? newMessage?.sentByUserId === loggedUserInfo?.userId
                    ? prev.getMessagesForConversation.messages
                    : [
                        { ...newMessage, tempId: null },
                        ...prev.getMessagesForConversation.messages.map(
                          //eslint-disable-next-line
                          (item: any) => ({ ...item, tempId: null })
                        ),
                      ]
                  : [],
            },
          });
        }
      },
    });
  }
  useEffect(() => {
    if (
      getMessagesData &&
      getMessagesData?.getMessagesForConversation &&
      getMessagesData?.getMessagesForConversation?.messages &&
      getMessagesData?.getMessagesForConversation?.messages?.length > 0
    ) {
      //eslint-disable-next-line
      let reversed: any = [];
      for (
        let i =
          getMessagesData?.getMessagesForConversation?.messages?.length - 1;
        i >= 0;
        i--
      ) {
        const valueAtIndex =
          getMessagesData?.getMessagesForConversation?.messages[i];

        reversed.push(valueAtIndex);
      }
      setMessages(reversed);
    } else {
      setMessages([]);
    }
    //eslint-disable-next-line
  }, [getMessagesData, getMessagesError, getMessagesLoading]);
  useEffect(() => {
    if (conversationId) {
      subscribeToMoreMessages();
    }
    //also need to add conversation Id in the dep array
    //eslint-disable-next-line
  }, [conversationId]);
  return (
    <ActiveConversationContext.Provider
      value={{
        conversationId,
        setConversationId,
        loggedUserInfo,
      }}
    >
      <SubscriptionContext.Provider value={messages}>
        {children}
      </SubscriptionContext.Provider>
    </ActiveConversationContext.Provider>
  );
}
