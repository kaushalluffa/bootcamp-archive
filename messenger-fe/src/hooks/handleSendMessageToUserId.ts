import { client } from "../apollo/clients/clients";
import { GET_MESSAGES_FOR_CONVERSATION } from "../apollo/queries/queries";

export default async function handleSendMessageToUserId(
    //eslint-disable-next-line
    sendMessageToUserId: any,
    //eslint-disable-next-line
    conversations: any,
    //eslint-disable-next-line
    conversationId: any,
    //eslint-disable-next-line
    loggedUserInfo: any,
    //eslint-disable-next-line
    messageBody: any,
    //eslint-disable-next-line
  setMessageBody: any
) {
  await sendMessageToUserId({
    variables: {
      input: {
        body: messageBody,
        sentToUserId: conversations
          //eslint-disable-next-line
          ?.find((item: any) => item?.id === conversationId)
          ?.participants?.find(
            //eslint-disable-next-line
            (p: any) => p?.userId !== loggedUserInfo?.userId
          )?.userId,
        conversationId: conversationId,
      },
    },
    //eslint-disable-next-line
    optimisticResponse: (data: any) => {
      return {
        sendMessageToUserId: {
          __typename: "MessageUpdate",
          body: data?.input?.body,
          id: "64e6dd5cee6422b4a065df94",
          conversationId: data?.input?.conversationId,
          conversations: null,
          createdAt: Date.now() / 1000,
          updatedAt: Date.now() / 1000,
          sentToUserId: data?.input?.sentToUserId,
          sentToProfileId: null,
          sentByUserId: loggedUserInfo?.userId,
          isLatestMessage: null,
          attachments: [],
          replies: [],
          reactions: null,
          isDeleted: false,
          isStarred: false,
          repliedToMessageId: null,
          repliedTo: null,
          tempId: "some id",
          user: null,
          profile: null,
        },
      };
    },
    //eslint-disable-next-line
    update: (_: any, { data: { sendMessageToUserId } }: any) => {
      setMessageBody("");
      const existing = client.readQuery({
        query: GET_MESSAGES_FOR_CONVERSATION,
        variables: {
          conversationId: conversationId,
          page: 1,
          limit: 50,
        },
      });
      client.writeQuery({
        query: GET_MESSAGES_FOR_CONVERSATION,
        variables: {
          conversationId: conversationId,
          page: 1,
          limit: 50,
        },
        data: {
          getMessagesForConversation: {
            ...existing.getMessagesForConversation,
            messages: existing?.getMessagesForConversation?.messages
              ? [
                  { ...sendMessageToUserId, replies: null, tempId: null },
                  ...existing.getMessagesForConversation.messages.map(
                    //eslint-disable-next-line
                    (item: any) => ({ ...item, replies: null, tempId: null })
                  ),
                ]
              : [],
          },
        },
      });
    },
  });
}
