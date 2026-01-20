import React, { useEffect, useState } from "react";
import MyContext from "./myContext";
import axios from "axios";

function myState(props) {
  const [isPatientCreated, setIsPatientCreated] = useState(false);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    
    const fetchPatients = async () => {
      try {
        const response = await axios.get("/api/patient/get-patients");
        setPatients(response.data);
      } catch (error) {
        console.error("Error fetching patients:", error);
      }
    };

    fetchPatients();
    // fetcheEnquiry();
    // fetchContact();
  }, []);

  return (
    <MyContext.Provider
      value={{ isPatientCreated, setIsPatientCreated, patients, setPatients }}
    >
      {props.children}
    </MyContext.Provider>
  );
}

export default myState;
