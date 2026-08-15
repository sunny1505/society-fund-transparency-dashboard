const STORAGE_KEY = "society_residents";

/**
 * Get all residents from localStorage
 */
export const getResidents = () => {
  try {
    const storedResidents = localStorage.getItem(STORAGE_KEY);

    if (!storedResidents) {
      return [];
    }

    const parsedResidents = JSON.parse(storedResidents);

    return Array.isArray(parsedResidents) ? parsedResidents : [];
  } catch (error) {
    console.error("Error reading residents:", error);
    return [];
  }
};

/**
 * Save all residents
 */
export const saveResidents = (residents) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(residents));

    // Notify all components in the same tab
    window.dispatchEvent(new Event("residentsUpdated"));

    return true;
  } catch (error) {
    console.error("Error saving residents:", error);
    return false;
  }
};

/**
 * Add new resident
 */
export const addResident = (residentData) => {
  const residents = getResidents();

  const newResident = {
    id: Date.now(),
    ...residentData,
    due: Number(residentData.due || 0),
    familyMembers: Number(residentData.familyMembers || 0),
  };

  const updatedResidents = [...residents, newResident];

  saveResidents(updatedResidents);

  return newResident;
};

/**
 * Update resident
 */
export const updateResident = (id, updatedData) => {
  const residents = getResidents();

  const updatedResidents = residents.map((resident) => {
    if (Number(resident.id) === Number(id)) {
      return {
        ...resident,
        ...updatedData,
        id: resident.id,
        due: Number(updatedData.due || 0),
        familyMembers: Number(updatedData.familyMembers || 0),
      };
    }

    return resident;
  });

  saveResidents(updatedResidents);

  return updatedResidents;
};

/**
 * Get single resident
 */
export const getResidentById = (id) => {
  const residents = getResidents();

  return residents.find(
    (resident) => Number(resident.id) === Number(id)
  );
};

/**
 * Delete resident
 */
export const deleteResident = (id) => {
  const residents = getResidents();

  const updatedResidents = residents.filter(
    (resident) => Number(resident.id) !== Number(id)
  );

  saveResidents(updatedResidents);

  return updatedResidents;
};