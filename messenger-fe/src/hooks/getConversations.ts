import { client } from "../apollo/clients/clients";
import { GET_CONVERSATIONS } from "../apollo/queries/queries";
import { useLazyQuery } from "@apollo/client";

export default function useGetConversations() {
  const [
    getConversations,
    {
      data: getConversationsData,
      error: getConversationsError,
      loading: getConversationsLoading,
      subscribeToMore,
    },
  ] = useLazyQuery(GET_CONVERSATIONS, {
    client: client,
    fetchPolicy: "network-only",
  });
  return {
    getConversations,
    getConversationsData,
    getConversationsError,
    getConversationsLoading,
    subscribeToMore,
  };
}
