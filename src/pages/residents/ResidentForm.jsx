import { useState, useEffect } from "react";

function ResidentForm({
  initialData = {},
  onSubmit,
  buttonText = "Save Resident",
}) {
  const [formData, setFormData] = useState({
    name: "",
    flat: "",
    mobile: "",
    email: "",
    occupation: "",
    familyMembers: "",
    maintenanceStatus: "Paid",
    address: "",
  });

  useEffect(() => {
    if (Object.keys(initialData).length > 0) {
      setFormData({
        name: initialData.name || "",
        flat: initialData.flat || "",
        mobile: initialData.mobile || "",
        email: initialData.email || "",
        occupation: initialData.occupation || "",
        familyMembers: initialData.familyMembers || "",
        maintenanceStatus:
          initialData.maintenanceStatus || "Paid",
        address: initialData.address || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.flat || !formData.mobile) {
      alert("Please fill all required fields.");
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >

        {/* Full Name */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Full Name *
          </label>

          <input
            type="text"
            name="name"
            placeholder="Enter Resident Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* Flat Number */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Flat Number *
          </label>

          <input
            type="text"
            name="flat"
            placeholder="A-101"
            value={formData.flat}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* Mobile */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Mobile Number *
          </label>

          <input
            type="tel"
            name="mobile"
            placeholder="9876543210"
            value={formData.mobile}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* Email */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Email
          </label>

          <input
            type="email"
            name="email"
            placeholder="example@gmail.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* Occupation */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Occupation
          </label>

          <input
            type="text"
            name="occupation"
            placeholder="Software Engineer"
            value={formData.occupation}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* Family Members */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Family Members
          </label>

          <input
            type="number"
            name="familyMembers"
            placeholder="4"
            value={formData.familyMembers}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* Maintenance Status */}

        <div>

          <label className="block text-sm font-medium mb-2">
            Maintenance Status
          </label>

          <select
            name="maintenanceStatus"
            value={formData.maintenanceStatus}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option>Paid</option>
            <option>Pending</option>
          </select>

        </div>

        {/* Address */}

        <div className="md:col-span-2">

          <label className="block text-sm font-medium mb-2">
            Address
          </label>

          <textarea
            rows="4"
            name="address"
            placeholder="Enter Complete Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
          />

        </div>

        {/* Buttons */}

        <div className="md:col-span-2 flex justify-end gap-4">

          <button
            type="reset"
            className="px-6 py-3 rounded-xl border hover:bg-gray-100 transition"
          >
            Reset
          </button>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            {buttonText}
          </button>

        </div>

      </form>

    </div>
  );
}

export default ResidentForm;