import { client } from "../apollo/clients/clients";
import { SEND_MESSAGE_TO_USER_ID } from "../apollo/mutations/mutations";
import { useMutation } from "@apollo/client";
export default function useSendMessageToUserId() {
  const [sendMessageToUserId, { loading: sendMessageToUserIdLoading }] =
    useMutation(SEND_MESSAGE_TO_USER_ID, {
      client: client,
    });
  return { sendMessageToUserId, sendMessageToUserIdLoading };
}
