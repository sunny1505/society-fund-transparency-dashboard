const initialResidents = [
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
  },
  {
    id: 5,
    name: "Vikas Kumar",
    flat: "E-502",
    mobile: "9876543214",
    email: "vikas@gmail.com",
    occupation: "Developer",
    familyMembers: 5,
    status: "Paid",
    due: 0,
    address: "Green Valley Society, New Delhi",
  },
];

const STORAGE_KEY = "society_residents";

export const getResidents = () => {
  const storedResidents = localStorage.getItem(STORAGE_KEY);

  if (storedResidents) {
    try {
      return JSON.parse(storedResidents);
    } catch (error) {
      console.error("Failed to read residents:", error);
    }
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(initialResidents)
  );

  return initialResidents;
};

export const saveResidents = (residents) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(residents)
  );
};

export const getResidentById = (id) => {
  const residents = getResidents();

  return residents.find(
    (resident) => Number(resident.id) === Number(id)
  );
};

export const addResident = (residentData) => {
  const residents = getResidents();

  const newResident = {
    ...residentData,
    id: Date.now(),
    due: Number(residentData.due || 0),
    familyMembers: Number(residentData.familyMembers || 0),
  };

  const updatedResidents = [
    ...residents,
    newResident,
  ];

  saveResidents(updatedResidents);

  return newResident;
};

export const updateResident = (id, updatedData) => {
  const residents = getResidents();

  const updatedResidents = residents.map((resident) =>
    Number(resident.id) === Number(id)
      ? {
          ...resident,
          ...updatedData,
          id: Number(id),
          due: Number(updatedData.due || 0),
          familyMembers: Number(
            updatedData.familyMembers || 0
          ),
        }
      : resident
  );

  saveResidents(updatedResidents);

  return updatedResidents.find(
    (resident) => Number(resident.id) === Number(id)
  );
};

export const deleteResident = (id) => {
  const residents = getResidents();

  const updatedResidents = residents.filter(
    (resident) =>
      Number(resident.id) !== Number(id)
  );

  saveResidents(updatedResidents);

  return updatedResidents;
};