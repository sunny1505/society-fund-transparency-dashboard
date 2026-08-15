// src/data/users.js

export const USER_STORAGE_KEY = "society_users";
export const CURRENT_USER_KEY = "society_current_user";

export const USER_ROLES = {
  OWNER: "owner",
  ADMIN: "admin",
  DEALER: "dealer",
  CUSTOMER: "customer",
};

export const ROLE_LABELS = {
  owner: "Owner",
  admin: "Admin / Treasurer",
  dealer: "Dealer / Staff",
  customer: "Customer",
};

export const getUsers = () => {
  try {
    const data = localStorage.getItem(USER_STORAGE_KEY);

    if (!data) {
      return [];
    }

    const parsed = JSON.parse(data);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Unable to read users:", error);
    return [];
  }
};

export const saveUsers = (users) => {
  localStorage.setItem(
    USER_STORAGE_KEY,
    JSON.stringify(users)
  );
};

export const getCurrentUser = () => {
  try {
    const data = localStorage.getItem(CURRENT_USER_KEY);

    if (!data) {
      return null;
    }

    return JSON.parse(data);
  } catch (error) {
    console.error("Unable to read current user:", error);
    return null;
  }
};

export const saveCurrentUser = (user) => {
  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(user)
  );
};

export const clearCurrentUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};