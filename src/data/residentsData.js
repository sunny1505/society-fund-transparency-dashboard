const STORAGE_KEY = "society_residents";

/*
|--------------------------------------------------------------------------
| Initial Residents
|--------------------------------------------------------------------------
| Ye sirf first time application load hone par use honge.
| Iske baad data localStorage se chalega.
|--------------------------------------------------------------------------
*/

const initialResidents = [
  {
    id: 1,
    name: "Rahul Sharma",
    flat: "A-101",
    mobile: "9876543210",
    email: "rahul@gmail.com",
    occupation: "Software Engineer",
    familyMembers: 4,
    maintenanceStatus: "Paid",
    status: "Paid",
    due: 0,
    address: "Green Valley Society, New Delhi",
  },
  {
    id: 2,
    name: "Sapna Bhawani",
    flat: "S-210",
    mobile: "8219185815",
    email: "sapnab﻿hawani19@gmail.com",
    occupation: "Business",
    familyMembers: 3,
    maintenanceStatus: "Pending",
    status: "Pending",
    due: 9600000,
    address: "Green Valley Society, New Delhi",
  },
  {
    id: 3,
    name: "Priya Singh",
    flat: "C-305",
    mobile: "9876543212",
    email: "priya@gmail.com",
    occupation: "Teacher",
    familyMembers: 4,
    maintenanceStatus: "Paid",
    status: "Paid",
    due: 0,
    address: "Green Valley Society, New Delhi",
  },
  {
    id: 4,
    name: "Neha Gupta",
    flat: "D-110",
    mobile: "9876543213",
    email: "neha@gmail.com",
    occupation: "Designer",
    familyMembers: 3,
    maintenanceStatus: "Pending",
    status: "Pending",
    due: 1800,
    address: "Green Valley Society, New Delhi",
  },
  {
    id: 5,
    name: "Vikas Kumar",
    flat: "E-502",
    mobile: "9876543214",
    email: "vikas@gmail.com",
    occupation: "Developer",
    familyMembers: 4,
    maintenanceStatus: "Paid",
    status: "Paid",
    due: 0,
    address: "Green Valley Society, New Delhi",
  },
];

/*
|--------------------------------------------------------------------------
| Get Residents
|--------------------------------------------------------------------------
*/

export const getResidents = () => {
  try {
    const storedResidents = localStorage.getItem(STORAGE_KEY);

    if (storedResidents) {
      return JSON.parse(storedResidents);
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialResidents)
    );

    return initialResidents;
  } catch (error) {
    console.error("Error loading residents:", error);

    return initialResidents;
  }
};

/*
|--------------------------------------------------------------------------
| Save Residents
|--------------------------------------------------------------------------
*/

export const saveResidents = (residents) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(residents)
    );

    /*
    Custom event:
    Isse same browser tab ke andar bhi
    ResidentList update ho jayegi.
    */
    window.dispatchEvent(
      new CustomEvent("residentsUpdated")
    );

    return true;
  } catch (error) {
    console.error("Error saving residents:", error);

    return false;
  }
};

/*
|--------------------------------------------------------------------------
| Add Resident
|--------------------------------------------------------------------------
*/

export const addResident = (residentData) => {
  const residents = getResidents();

  const newResident = {
    id: Date.now(),
    ...residentData,

    status:
      residentData.status ||
      residentData.maintenanceStatus ||
      "Paid",

    due: Number(residentData.due || 0),
  };

  const updatedResidents = [
    ...residents,
    newResident,
  ];

  saveResidents(updatedResidents);

  return newResident;
};

/*
|--------------------------------------------------------------------------
| Update Resident
|--------------------------------------------------------------------------
*/

export const updateResident = (id, updatedData) => {
  const residents = getResidents();

  const updatedResidents = residents.map((resident) => {
    if (Number(resident.id) !== Number(id)) {
      return resident;
    }

    return {
      ...resident,
      ...updatedData,

      id: resident.id,

      status:
        updatedData.status ||
        updatedData.maintenanceStatus ||
        resident.status ||
        "Paid",

      due: Number(updatedData.due || 0),
    };
  });

  saveResidents(updatedResidents);

  return updatedResidents.find(
    (resident) => Number(resident.id) === Number(id)
  );
};

/*
|--------------------------------------------------------------------------
| Delete Resident
|--------------------------------------------------------------------------
*/

export const deleteResident = (id) => {
  const residents = getResidents();

  const updatedResidents = residents.filter(
    (resident) =>
      Number(resident.id) !== Number(id)
  );

  saveResidents(updatedResidents);

  return updatedResidents;
};

/*
|--------------------------------------------------------------------------
| Get Resident By ID
|--------------------------------------------------------------------------
*/

export const getResidentById = (id) => {
  const residents = getResidents();

  return residents.find(
    (resident) =>
      Number(resident.id) === Number(id)
  );
};

export default initialResidents;