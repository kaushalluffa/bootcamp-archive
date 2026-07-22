import { gql } from '@apollo/client';
export const CREATE_CONVERSATION = gql`
  mutation CreateConversation($input: CreateConversationInput!) {
    createConversation(input: $input) {
      id
      groupName
      groupProfilePicUrl
      participants {
        userId
        email
        name
        username
      }
    }
  }
`;
export const SEND_MESSAGE_TO_USER_ID = gql`
  mutation SendMessageToUserId($input: SendMessageToUserIdInput) {
    sendMessageToUserId(input: $input) {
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
`;
export const SIGNUP = gql`
  mutation SignUp($input: SignupInput) {
    signUp(input: $input) {
      success
      message
    }
  }
`;
export const LOGIN = gql`
  mutation Login($input: LoginInput) {
    login(input: $input) {
      success
      message
    }
  }
`;