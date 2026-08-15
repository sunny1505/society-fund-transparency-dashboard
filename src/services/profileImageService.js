// =====================================================
// PROFILE IMAGE SERVICE
// =====================================================

const PROFILE_IMAGE_PREFIX = "society_profile_image_";

// -----------------------------------------------------
// Create unique storage key for each user
// -----------------------------------------------------
const getStorageKey = (userIdentifier) => {
  if (!userIdentifier) {
    return null;
  }

  return `${PROFILE_IMAGE_PREFIX}${String(userIdentifier)
    .trim()
    .toLowerCase()}`;
};


// -----------------------------------------------------
// Save profile image
// -----------------------------------------------------
export const saveProfileImage = (userIdentifier, imageData) => {
  try {
    const key = getStorageKey(userIdentifier);

    if (!key) {
      return false;
    }

    localStorage.setItem(key, imageData);

    // Notify other components
    window.dispatchEvent(
      new CustomEvent("profileImageUpdated", {
        detail: {
          userIdentifier,
          imageData,
        },
      })
    );

    return true;
  } catch (error) {
    console.error("Error saving profile image:", error);
    return false;
  }
};


// -----------------------------------------------------
// Get profile image
// -----------------------------------------------------
export const getProfileImage = (userIdentifier) => {
  try {
    const key = getStorageKey(userIdentifier);

    if (!key) {
      return null;
    }

    return localStorage.getItem(key);
  } catch (error) {
    console.error("Error getting profile image:", error);
    return null;
  }
};


// -----------------------------------------------------
// Delete profile image
// -----------------------------------------------------
export const deleteProfileImage = (userIdentifier) => {
  try {
    const key = getStorageKey(userIdentifier);

    if (!key) {
      return false;
    }

    localStorage.removeItem(key);

    window.dispatchEvent(
      new CustomEvent("profileImageUpdated", {
        detail: {
          userIdentifier,
          imageData: null,
        },
      })
    );

    return true;
  } catch (error) {
    console.error("Error deleting profile image:", error);
    return false;
  }
};