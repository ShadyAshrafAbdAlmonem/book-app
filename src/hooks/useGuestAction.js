import { useAuth } from "../contexts/AuthContext";
import toast from "react-hot-toast";

export const useGuestAction = () => {
  const { user } = useAuth();

  const requireLogin = (action = "continue") => {
    if (!user) {
      toast.error(`You must log in to ${action}.`, {
        position: "top-center",
        duration: 4000,
      });
      return false;
    }
    return true;
  };

  return { requireLogin };
};