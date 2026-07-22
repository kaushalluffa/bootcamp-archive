import { CONVERSATION_UPDATE } from "../apollo/subscriptions/subscriptions";
//eslint-disable-next-line
export default function subscribeToMoreConversation(subscribeToMore: any) {
  subscribeToMore({
    document: CONVERSATION_UPDATE,

    //eslint-disable-next-line
    updateQuery: (prev: any, { subscriptionData }: any) => {
      if (!subscriptionData) {
        return prev;
      } else {
        const newConversation = subscriptionData?.data?.conversationUpdate;
        if (
          prev?.getConversationsOfUserId?.conversations?.find(
            //eslint-disable-next-line
            (c: any) => c?.id === newConversation?.id
          )
        ) {
          return prev;
        } else {
          return Object.assign({}, prev, {
            getConversationsOfUserId: {
              __typename: "GetConversationsResponse",
              conversations: prev?.getConversationsOfUserId?.conversations
                ? [
                    {
                      ...newConversation,
                      createdAt: null,
                      isGroup: null,
                      latestMessage: null,
                      latestMessageId: null,
                      muted: null,
                      profileId: null,
                      updatedAt: null,
                      userId: null,
                    },
                    ...prev.getConversationsOfUserId.conversations,
                  ]
                : [],
            },
          });
        }
      }
    },
  });
}
