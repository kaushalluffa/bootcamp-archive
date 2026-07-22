export default async function handleCreateConversation(
  //eslint-disable-next-line
  addedUsers: any,
  //eslint-disable-next-line
  createConversation: any,
  //eslint-disable-next-line
  loggedUserInfo: any,
  //eslint-disable-next-line
  setAddedUsers: any,
  //eslint-disable-next-line
  setOpenModal: any
) {
  const participants =
    addedUsers && addedUsers?.length > 0
      ? //eslint-disable-next-line
        addedUsers?.map((item: any) => ({
          userId: item?.id,
          email: item?.email,
          username: item?.username,
          name: item?.name,
        }))
      : [];
  await createConversation({
    variables: {
      input: {
        participants: [
          ...participants,
          {
            userId: loggedUserInfo?.userId,
            email: loggedUserInfo?.email,
            username: loggedUserInfo?.username || "N/A",
            name: loggedUserInfo?.name || "N/A",
          },
        ],
      },
    },
    refetchQueries: ["GetConversationsOfUserId"],
  });
  setAddedUsers([]);
  setOpenModal(false);
}
