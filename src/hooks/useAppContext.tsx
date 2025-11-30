import { useContext } from "react";
import { RegistrationContext } from "../context/RegistrationContext";
import { AuthContext } from "../context/AuthContext";

export const useRegistrationContext = () => {
    const registrationContext = useContext(RegistrationContext);

    return { ...registrationContext };
};

export const useAuthContext = () => {
    const authContext = useContext(AuthContext);

    return { ...authContext };
};
