import { MutationCreateConversationArgs } from "../../generated_types.js";

import { GraphQLError } from "graphql";
import { ResolverContext } from "../../index.js";

export default async function createConversationHandler(
  args: MutationCreateConversationArgs,
  context: ResolverContext
) {
  const prisma = context.prisma;
  if (!context?.user?.userId) {
    throw new GraphQLError("UNAUTHENTICATED");
  } else {
    try {
      let createObj: any = {};
      if (args.input.groupName) {
        createObj.isGroup = true;
        createObj.groupName = args.input.groupName;
        if (args.input.groupProfilePicUrl) {
          createObj.groupProfilePicUrl = args.input.groupProfilePicUrl;
        }
      }
      const newConversation = await prisma.conversations.create({
        data: {
          participants: {
            createMany: { data: args.input.participants },
          },
          ...createObj,
        },
        select: {
          id: true,
          createdAt: true,
          groupName: true,
          groupProfilePicUrl: true,
          isGroup: true,
          muted: true,
          updatedAt: true,
          participants: {
            include: {
              user: {
                select: { email: true, name: true, id: true, username: true },
              },
            },
          },
        },
      });
      if (newConversation) {
        context.pubsub.publish("SEND_CONVERSATION_UPDATE", {
          conversationUpdate: newConversation,
        });
        return {
          ...newConversation,
          participants: newConversation.participants?.map((p) => ({
            ...p,
            email: p.user.email,
            name: p.user.name,
            username: p.user.username,
          })),
        };
      } else {
        throw new GraphQLError("Error creating conversation. Please try again");
      }
    } catch (error) {
      throw new GraphQLError(error.message);
    }
  }
}
