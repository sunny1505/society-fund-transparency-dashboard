// =====================================================
// AUTH SERVICE
// =====================================================

const USERS_KEY = "society_users";
const CURRENT_USER_KEY = "society_current_user";

// =====================================================
// GET ALL USERS
// =====================================================

export const getUsers = () => {
  try {
    const users = localStorage.getItem(USERS_KEY);

    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error("Unable to read users:", error);

    return [];
  }
};

// =====================================================
// SAVE USERS
// =====================================================

const saveUsers = (users) => {
  localStorage.setItem(
    USERS_KEY,
    JSON.stringify(users)
  );
};

// =====================================================
// REGISTER USER
// =====================================================

export const registerUser = async (userData) => {
  const users = getUsers();

  const existingUser = users.find(
    (user) =>
      user.email.toLowerCase() ===
      userData.email.toLowerCase()
  );

  if (existingUser) {
    return {
      success: false,
      message: "This email is already registered.",
    };
  }

  const newUser = {
    id: Date.now().toString(),

    name: userData.name,

    email: userData.email.toLowerCase(),

    mobile: userData.mobile,

    password: userData.password,

    role: userData.role || "customer",

    status: "active",

    createdAt: new Date().toISOString(),

    lastLogin: null,
  };

  users.push(newUser);

  saveUsers(users);

  return {
    success: true,
    user: newUser,
    message: "Registration successful.",
  };
};

// =====================================================
// LOGIN USER
// =====================================================

export const loginUser = async (
  email,
  password
) => {
  const users = getUsers();

  const userIndex = users.findIndex(
    (user) =>
      user.email.toLowerCase() ===
        email.toLowerCase() &&
      user.password === password
  );

  if (userIndex === -1) {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  const user = {
    ...users[userIndex],
    status: "active",
    lastLogin: new Date().toISOString(),
  };

  users[userIndex] = user;

  saveUsers(users);

  localStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(user)
  );

  return {
    success: true,
    user,
    message: "Login successful.",
  };
};

// =====================================================
// GET LOGGED-IN USER
// =====================================================

export const getLoggedInUser = () => {
  try {
    const user = localStorage.getItem(
      CURRENT_USER_KEY
    );

    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error(
      "Unable to get logged-in user:",
      error
    );

    return null;
  }
};

// =====================================================
// CHECK AUTHENTICATION
// =====================================================

export const isAuthenticated = () => {
  return !!getLoggedInUser();
};

// =====================================================
// LOGOUT
// =====================================================

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

// =====================================================
// RESET PASSWORD
// =====================================================

export const resetPassword = async (
  email,
  newPassword
) => {
  const users = getUsers();

  const userIndex = users.findIndex(
    (user) =>
      user.email.toLowerCase() ===
      email.toLowerCase()
  );

  if (userIndex === -1) {
    return {
      success: false,
      message: "No account found with this email.",
    };
  }

  users[userIndex] = {
    ...users[userIndex],
    password: newPassword,
  };

  saveUsers(users);

  return {
    success: true,
    message: "Password reset successful.",
  };
};

// =====================================================
// GET USER BY EMAIL
// =====================================================

export const getUserByEmail = (email) => {
  const users = getUsers();

  return (
    users.find(
      (user) =>
        user.email.toLowerCase() ===
        email.toLowerCase()
    ) || null
  );
};