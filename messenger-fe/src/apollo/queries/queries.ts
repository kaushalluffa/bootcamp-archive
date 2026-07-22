import { gql } from '@apollo/client';
export const GET_USERS = gql`
  query GetUsers($search: String, $page: Int, $limit: Int) {
    getUsers(search: $search, page: $page, limit: $limit) {
      users {
        id
        email
        name
        username
      }
      totalCount
    }
  }
`;
export const GET_CONVERSATIONS = gql`
  query GetConversationsOfUserId($input: GetConversationOfUserIdInput) {
    getConversationsOfUserId(input: $input) {
      conversations {
        id
        userId
        participants {
          userId
          email
          name
          username
        }
        createdAt
        updatedAt
        isGroup
        groupName
        muted
        groupProfilePicUrl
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
      totalCount
    }
  }
`;
export const GET_MESSAGES_FOR_CONVERSATION = gql`
  query GetMessagesForConversation(
    $conversationId: Int
    $page: Int
    $limit: Int
  ) {
    getMessagesForConversation(
      conversationId: $conversationId
      page: $page
      limit: $limit
    ) {
      messages {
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
      totalCount
    }
  }
`;