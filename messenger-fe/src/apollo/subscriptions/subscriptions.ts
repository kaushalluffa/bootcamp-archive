import { gql } from "@apollo/client";

export const MESSAGE_UPDATE = gql`
  subscription MessageUpdate($conversationId: Int) {
    messageUpdate(conversationId: $conversationId) {
      id
      conversationId
      createdAt
      updatedAt
      body
      sentToUserId
      sentByUserId
      attachments
      isDeleted
      isStarred
      tempId
      seenByIds
    }
  }
`;
export const CONVERSATION_UPDATE = gql`
  subscription ConversationUpdate {
    conversationUpdate {
      id
      userId
      createdAt
      updatedAt
      isGroup
      groupName
      muted
      groupProfilePicUrl
      participants {
        userId
        email
        name
        username
      }
      latestMessage {
        id
        conversationId
        createdAt
        updatedAt
        body
        sentToUserId
        sentByUserId
        attachments
        isDeleted
        isStarred
        seenByIds
      }
    }
  }
`;
