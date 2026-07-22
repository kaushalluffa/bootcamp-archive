import { useMutation } from "@apollo/client";
import { CREATE_CONVERSATION } from "../apollo/mutations/mutations";
import { client } from "../apollo/clients/clients";

export default function useCreateConversation() {
      const [createConversation, { loading: createConversationLoading }] =
        useMutation(CREATE_CONVERSATION, {
          client: client,
        });
    return {createConversation,createConversationLoading}
}