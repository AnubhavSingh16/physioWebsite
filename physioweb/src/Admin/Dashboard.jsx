import myContext from "../Context/myContext";
import React, { useContext, useState, useEffect } from "react";
import axios from "axios";

const Dashboard = () => {
  const { patients, setPatients } = useContext(myContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [phoneTerm, setPhoneTerm] = useState("");
  const [filteredPatients, setFilteredPatients] = useState(patients);

  const totalPatients = filteredPatients.length;
  const resolvedCount = filteredPatients.filter(
    (patient) => patient.status === "Resolved"
  ).length;
  const notResolvedCount = filteredPatients.filter(
    (patient) => patient.status !== "Resolved"
  ).length;

  const getStatusIcon = (status) => {
    return status === "Resolved" ? "✔" : "✘";
  };

  const getStatusBgColor = (status) => {
    return status === "Resolved" ? "bg-green-500" : "bg-red-500";
  };

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get("/api/patient/get-patients");
        setPatients(response.data);
        setFilteredPatients(response.data);
      } catch (error) {
        console.error("Error fetching patients:", error);
      }
    };

    fetchPatients();
  }, []);

  const handleDelete = async (id, index) => {
    try {
      await axios.delete(`/api/patient/delete-patient/${id}`);
      const updatedPatients = filteredPatients.filter((_, i) => i !== index);
      setFilteredPatients(updatedPatients);
      setPatients(updatedPatients);
    } catch (error) {
      console.error("Error deleting patient:", error);
      alert("Failed to delete patient.");
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    const newStatus =
      currentStatus === "Resolved" ? "Not Resolved" : "Resolved";

    try {
      await axios.put(`/api/patient/update-patient/${id}`, {
        status: newStatus,
      });

      const updatedPatients = filteredPatients.map((patient) =>
        patient._id === id ? { ...patient, status: newStatus } : patient
      );
      setFilteredPatients(updatedPatients);
      setPatients(updatedPatients);
    } catch (error) {
      console.error("Error updating patient status:", error);
      alert("Failed to update patient status.");
    }
  };

  const handleSearch = async () => {
    if (!searchTerm && !phoneTerm) {
      setFilteredPatients(patients);
      return;
    }
  
    const trimmedName = searchTerm.trim();
    const trimmedPhone = phoneTerm.trim();
  
    try {
      const response = await axios.post("/api/patient/search-patients", {
        name: trimmedName,
        phone: trimmedPhone,
      });
  
      console.log("Search Response:", response.data);
      setFilteredPatients(response.data);
    } catch (error) {
      console.error("Error searching patients:", error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-xl md:text-5xl font-light mb-10 text-center">
        Admin Dashboard
      </h1>

      {/* Enquiry */}

      <div className=" grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 text-center">
        <button className="bg-blue-700 p-4 rounded-full text-white">
          Appointment
        </button>
        <button className="bg-blue-700 p-4 rounded-full text-white">
          Enquriy
        </button>
        <button className="bg-blue-700 p-4 rounded-full text-white">
          Contact us
        </button>
      </div>

      {/* Display total counts as cards */}
      <div className=" bg-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 text-center">
        <div className="border-2 border-black text-black p-4 rounded shadow">
          <h2 className="text-lg font-semibold">Total Count</h2>
          <p className="text-2xl">{totalPatients}</p>
        </div>
        <div className="border-2 border-green-800 text-green-600 p-4 rounded shadow">
          <h2 className="text-lg font-semibold">Resolved</h2>
          <p className="text-2xl">{resolvedCount}</p>
        </div>
        <div className="border-2 border-red-800 text-red-600 p-4 rounded shadow">
          <h2 className="text-lg font-semibold">Not Resolved</h2>
          <p className="text-2xl">{notResolvedCount}</p>
        </div>
      </div>

      {/* Search bar */}
      <div className="mb-6 flex justify-center">
        <div className="p-4 rounded-lg shadow-lg bg-slate-600 w-full">
          <div className="flex justify-center items-center">
            <input
              type="text"
              placeholder="Search by name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-2 border-black p-2 rounded w-1/4"
            />
            <input
              type="text"
              placeholder="Search by phone"
              value={phoneTerm}
              onChange={(e) => setPhoneTerm(e.target.value)}
              className="border-2 border-black p-2 rounded ml-2 w-1/4"
            />
            <button
              onClick={handleSearch}
              className="ml-2 bg-blue-500 text-white px-4 py-2 rounded-2xl"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Patient table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border-2 border-black">
          <thead>
            <tr className="border-2 border-blue-600 bg-slate-500">
              <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                Index
              </th>
              <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                Name
              </th>
              <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                Phone
              </th>
              <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                Date
              </th>
              <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                Time
              </th>
              <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                Reason
              </th>
              <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                Status
              </th>
              <th className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((patient, index) => (
              <tr key={patient._id} className="border-2 border-black">
                <td className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black text-center">
                  {index + 1}
                </td>
                <td className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                  {patient.name}
                </td>
                <td className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                  {patient.phone}
                </td>
                <td className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                  {new Date(patient.date).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </td>
                <td className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                  {patient.time}
                </td>
                <td className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black">
                  {patient.reason}
                </td>
                <td
                  className={`py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black text-white text-center cursor-pointer ${getStatusBgColor(
                    patient.status
                  )}`}
                  onClick={() =>
                    handleToggleStatus(patient._id, patient.status)
                  }
                >
                  {getStatusIcon(patient.status)}
                </td>
                <td className="py-2 px-2 sm:px-4 text-xs sm:text-sm border-2 border-black text-center">
                  <button
                    className="bg-red-500 text-white px-3 py-2 rounded-2xl p-2 cursor-pointer"
                    onClick={() => handleDelete(patient._id, index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
