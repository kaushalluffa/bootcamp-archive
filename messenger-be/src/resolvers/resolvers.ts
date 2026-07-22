import createConversationHandler from "../controllers/createConversationController.js";
import { withFilter } from "graphql-subscriptions";
import dateScalar from "./dateScalar.js";
import GraphQLJSON from "graphql-type-json";
import sendMessageToUserId from "../controllers/sendMessageToUserId.js";
import getConversationsOfUserIdHandler from "../controllers/getConversationsOfUserIdHandler.js";
import getMessagesForConversationHandler from "../controllers/getMessagesForConversationHandler.js";
import getUsersHanlder from "../controllers/getUsersHandler.js";
import signUp from "../controllers/signupController.js";
import login from "../controllers/loginController.js";
import { QueryGetConversationsOfUserIdArgs } from "../../generated_types";
import {
  GetConversationsOfUserId,
  QueryGetMessagesForConversationArgs,
  MutationCreateConversationArgs,
  MutationSignUpArgs,
  MutationLoginArgs,
  MutationSendMessageToUserIdArgs,
  Participants,
  QueryGetUsersArgs,
} from "../../generated_types.js";

export const resolvers: any = {
  Date: dateScalar,
  JSON: GraphQLJSON,
  Query: {
    getUsers: (_: any, args: QueryGetUsersArgs, context: any) => {
      return getUsersHanlder(args, context);
    },
    getConversationsOfUserId: (
      _: any,
      args: QueryGetConversationsOfUserIdArgs,
      context: any
    ) => {
      return getConversationsOfUserIdHandler(args, context);
    },
    getMessagesForConversation: (
      _: any,
      args: QueryGetMessagesForConversationArgs,
      context: any
    ) => {
      return getMessagesForConversationHandler(args, context);
    },
  },
  Mutation: {
    createConversation: (
      _: any,
      args: MutationCreateConversationArgs,
      context: any
    ) => {
      return createConversationHandler(args, context);
    },
    signUp: (_: any, args: MutationSignUpArgs, context: any) => {
      return signUp(args, context);
    },
    login: (_: any, args: MutationLoginArgs, context: any) => {
      return login(args, context);
    },
    updateSeenByIds: (_: any, args: any, context: any) => {
      return true;
    },
    sendMessageToUserId: (
      _: any,
      args: MutationSendMessageToUserIdArgs,
      context: any
    ) => sendMessageToUserId(args, context),
  },
  Subscription: {
    messageUpdate: {
      subscribe: withFilter(
        (_, args: any, context: any) =>
          context.pubsub.asyncIterator("SEND_MESSAGE_TO_USER_ID"),
        (payload, variables, context: any) => {
          return (
            payload.messageUpdate.conversationId.toString() ===
            variables.conversationId
          );
        }
      ),
    },
    conversationUpdate: {
      subscribe: withFilter(
        (_, args: any, context: any) =>
          context.pubsub.asyncIterator("SEND_CONVERSATION_UPDATE"),
        (payload, variables, context: any) => {
          return !!payload.conversationUpdate.participants?.some(
            (p: any) => p?.userId === context.user.userId
          );
        }
      ),
    },
  },
};
