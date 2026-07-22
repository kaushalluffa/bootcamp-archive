import { GraphQLError } from "graphql";
import { MutationSendMessageToUserIdArgs } from "../../generated_types.js";
import { ResolverContext } from "../../index.js";

export default async function sendMessageToUserId(
  args: MutationSendMessageToUserIdArgs | any,
  context: ResolverContext
) {
  const prisma = context.prisma;
  if (!context?.user?.userId) {
    throw new GraphQLError("UNAUTHENTICATED");
  } else {
    const conversationExist = await prisma.conversations.findFirst({
      where: { id: args.input.conversationId },
    });
    if (!conversationExist) {
      throw new GraphQLError("Conversation doesnt exist.")
    }

    const { tempId, ...rest} = args.input
    try {
      const createMessage = await prisma.message.create({
        data: {
          ...rest,
          seenByIds: [context.user.userId],
          senderId: context.user.userId,
        },
      });
      if (createMessage) {
        context.pubsub.publish("SEND_MESSAGE_TO_USER_ID", {
          messageUpdate: {
            ...createMessage,
            tempId,
          },
        });
        return createMessage;
      } else {
        throw new GraphQLError("Error sending the message.");
      }
    } catch (error) {
      throw new GraphQLError(error.message);
    }
  }
}
