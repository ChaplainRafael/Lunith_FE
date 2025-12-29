import {OnlineUsersContext} from "../../context/OnlineUsersContext";
import { useContext } from "react";


const UserList = ({users}) => {
  const onlineUsers = useContext(OnlineUsersContext);

  return(
    <ul className="p-2 bg-white shadow rounded-lg">
        {users.map((user)=>{
            const isOnline = onlineUsers.includes(user._id);
            return(
                <li key={user._id} className="flex items-center justify-between py-1 px-2 border-b last:border-none">
                    <span>{user.username || user.email}</span>
                    <span
                        className={`h-2 w-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
                        title={isOnline ? 'Online' : 'Offline'}
                    ></span>
                </li>
            );
        })}
    </ul>
  );

};

export default UserList;
