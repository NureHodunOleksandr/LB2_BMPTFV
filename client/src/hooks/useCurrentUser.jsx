import { createContext, useContext, useEffect, useState } from "react";

import { socialApi } from "../api/socialApi";

const STORAGE_KEY = "basic-social-network-current-user";
const CurrentUserContext = createContext(null);

export function CurrentUserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(() => {
    const storedValue = localStorage.getItem(STORAGE_KEY);
    return storedValue ? Number(storedValue) : null;
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadUsers = async () => {
    setLoading(true);

    try {
      const fetchedUsers = await socialApi.getUsers();
      setUsers(fetchedUsers);
      setError("");

      setCurrentUserId((previousValue) => {
        if (previousValue && fetchedUsers.some((user) => user.id === previousValue)) {
          return previousValue;
        }

        const storedValue = Number(localStorage.getItem(STORAGE_KEY));
        if (storedValue && fetchedUsers.some((user) => user.id === storedValue)) {
          return storedValue;
        }

        return fetchedUsers[0]?.id || null;
      });
    } catch (fetchError) {
      setError(fetchError.message || "Не вдалося завантажити користувачів.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    if (currentUserId) {
      localStorage.setItem(STORAGE_KEY, String(currentUserId));
    }
  }, [currentUserId]);

  const currentUser = users.find((user) => user.id === currentUserId) || null;

  return (
    <CurrentUserContext.Provider
      value={{
        currentUser,
        currentUserId,
        error,
        loading,
        refreshUsers: loadUsers,
        selectCurrentUser: (userId) => setCurrentUserId(Number(userId)),
        users
      }}
    >
      {children}
    </CurrentUserContext.Provider>
  );
}

export function useCurrentUser() {
  const context = useContext(CurrentUserContext);

  if (!context) {
    throw new Error("Хук useCurrentUser потрібно використовувати всередині CurrentUserProvider.");
  }

  return context;
}
