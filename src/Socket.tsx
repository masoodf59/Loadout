import { io } from "socket.io-client";
import useUserStore from "./components/Store/UseAuthStore";
const token = useUserStore.getState().token;

export const socket = io("https://api.loadoutp2p.com", {
  transports: ["websocket"],
  auth: {
    token: token,
  },
});
