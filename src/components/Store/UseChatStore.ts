import { create } from "zustand";
import { socket } from "@src/Socket"; // your existing socket instance
import { toast } from "sonner";

interface Message {
  conversation_id: number;
  count: number;
  sender_id: number;
}

interface ChatState {
  messages: Message[];
  addMessage: (message: Message) => void;
  clearMessages: () => void;
  initializeSocketListeners: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],

  addMessage: (message) => {
    set((state) => ({
      messages: [...state.messages, message],
    }));
  },

  clearMessages: () => set({ messages: [] }),

  initializeSocketListeners: () => {
    const { addMessage } = get();

    socket.on("messageAlert", (data) => {
      addMessage(data);
    });
  },
}));
