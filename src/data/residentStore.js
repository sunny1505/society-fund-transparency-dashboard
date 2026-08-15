const STORAGE_KEY = "society_residents";

/*
|--------------------------------------------------------------------------
| Default Residents
|--------------------------------------------------------------------------
| Ye sirf first time localStorage empty hone par use honge.
| Uske baad saara data localStorage se aayega.
|--------------------------------------------------------------------------
*/

const defaultResidents = [
  {
    id: 1,
    name: "Rahul Sharma",
    flat: "A-101",
    mobile: "9876543210",
    email: "rahul@gmail.com",
    occupation: "Software Engineer",
    familyMembers: 4,
    status: "Paid",
    due: 0,
    address: "Green Valley Society, New Delhi",
    joined: "12 Jan 2024",
  },
  {
    id: 2,
    name: "Amit Verma",
    flat: "B-203",
    mobile: "9876543211",
    email: "amit@gmail.com",
    occupation: "Business",
    familyMembers: 3,
    status: "Pending",
    due: 2500,
    address: "Green Valley Society, New Delhi",
    joined: "15 Feb 2024",
  },
  {
    id: 3,
    name: "Priya Singh",
    flat: "C-305",
    mobile: "9876543212",
    email: "priya@gmail.com",
    occupation: "Teacher",
    familyMembers: 4,
    status: "Paid",
    due: 0,
    address: "Green Valley Society, New Delhi",
    joined: "20 Mar 2024",
  },
  {
    id: 4,
    name: "Neha Gupta",
    flat: "D-110",
    mobile: "9876543213",
    email: "neha@gmail.com",
    occupation: "Designer",
    familyMembers: 2,
    status: "Pending",
    due: 1800,
    address: "Green Valley Society, New Delhi",
    joined: "05 Apr 2024",
  },
  {
    id: 5,
    name: "Vikas Kumar",
    flat: "E-502",
    mobile: "9876543214",
    email: "vikas@gmail.com",
    occupation: "Manager",
    familyMembers: 5,
    status: "Paid",
    due: 0,
    address: "Green Valley Society, New Delhi",
    joined: "10 May 2024",
  },
];

/*
|--------------------------------------------------------------------------
| Get Residents
|--------------------------------------------------------------------------
*/

export function getResidents() {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(defaultResidents)
      );

      return defaultResidents;
    }

    const parsedData = JSON.parse(storedData);

    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    console.error("Unable to read residents:", error);

    return [];
  }
}

/*
|--------------------------------------------------------------------------
| Save All Residents
|--------------------------------------------------------------------------
*/

export function saveResidents(residents) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(residents)
    );

    return true;
  } catch (error) {
    console.error("Unable to save residents:", error);

    return false;
  }
}

/*
|--------------------------------------------------------------------------
| Get Single Resident
|--------------------------------------------------------------------------
*/

export function getResidentById(id) {
  const residents = getResidents();

  return residents.find(
    (resident) => Number(resident.id) === Number(id)
  );
}

/*
|--------------------------------------------------------------------------
| Add Resident
|--------------------------------------------------------------------------
*/

export function addResident(residentData) {
  const residents = getResidents();

  const newResident = {
    ...residentData,
    id: Date.now(),
    familyMembers: Number(residentData.familyMembers) || 0,
    due: Number(residentData.due) || 0,
    joined:
      residentData.joined ||
      new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
  };

  const updatedResidents = [
    ...residents,
    newResident,
  ];

  saveResidents(updatedResidents);

  return newResident;
}

/*
|--------------------------------------------------------------------------
| Update Resident
|--------------------------------------------------------------------------
*/

export function updateResident(id, updatedData) {
  const residents = getResidents();

  const updatedResidents = residents.map((resident) => {
    if (Number(resident.id) !== Number(id)) {
      return resident;
    }

    return {
      ...resident,
      ...updatedData,
      id: resident.id,
      familyMembers:
        Number(updatedData.familyMembers) || 0,
      due: Number(updatedData.due) || 0,
    };
  });

  saveResidents(updatedResidents);

  return updatedResidents.find(
    (resident) => Number(resident.id) === Number(id)
  );
}

/*
|--------------------------------------------------------------------------
| Delete Resident
|--------------------------------------------------------------------------
*/

export function deleteResident(id) {
  const residents = getResidents();

  const updatedResidents = residents.filter(
    (resident) => Number(resident.id) !== Number(id)
  );

  saveResidents(updatedResidents);

  return updatedResidents;
}

/*
|--------------------------------------------------------------------------
| Reset Demo Data
|--------------------------------------------------------------------------
| Optional helper.
|--------------------------------------------------------------------------
*/

export function resetResidents() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(defaultResidents)
  );

  return defaultResidents;
}