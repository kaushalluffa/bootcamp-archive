import { useLazyQuery } from '@apollo/client';
import { GET_USERS } from '../apollo/queries/queries';
import { client } from '../apollo/clients/clients';
export default function useGetUsers() {
     const [
       getUsers,
       //eslint-disable-next-line
       { data: getUsersData },
     ] = useLazyQuery(GET_USERS, {
       client: client,
       fetchPolicy: "network-only",
     });
    return {getUsers,getUsersData}
}