import { useEffect, createContext, useState,useContext } from "react";
import socket from "../socket/socket";

export const OnlineUsersContext = createContext([]);

export const OnlineUserProvider = ({children,boardId}) => {
  const [onlineUsers,setOnlineUsers] = useState([]);

  useEffect(()=>{
    const handleOnlineUsers = (userIds) => {
      setOnlineUsers(userIds);
    };

    socket.on("online-users",handleOnlineUsers);

    return()=>{
        socket.off("online-users",handleOnlineUsers);
    };
    
  },[]);

    return (
    <OnlineUsersContext.Provider value={onlineUsers}>
      {children}
    </OnlineUsersContext.Provider>
  );
};

export const useOnlineUsers = () => useContext(OnlineUsersContext);
