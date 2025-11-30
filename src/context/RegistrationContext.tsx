import React, { createContext, FC, useMemo, useState } from "react";
import { createUserWithEmailAndPassword } from "@react-native-firebase/auth";
import { authFirebase } from "../utils/firebase/config";
import { getFirestore, setDoc, doc } from "@react-native-firebase/firestore";

export interface UserDataForRegistration {
    email?: string | null;
    password?: string | null;
    name?: string | null;
}

interface IRegistrationContext {
    userDataForRegistration: UserDataForRegistration;
    onChangeDataUserForRegistration: (data: UserDataForRegistration) => void;
    onChangeClearDataUserForRegistration: () => void;
    onSaveUser: (data: UserDataForRegistration) => void;
}

interface IRegistrationProvider {
    children: React.ReactNode;
}

export const RegistrationContext = createContext<IRegistrationContext>({
    userDataForRegistration: {},
    onChangeDataUserForRegistration: () => {},
    onChangeClearDataUserForRegistration: () => {},
    onSaveUser: () => {},
});

export const RegistrationProvider: FC<IRegistrationProvider> = ({
    children,
}) => {
    const [userDataForRegistration, setUserDataForRegistration] =
        useState<UserDataForRegistration>({});

    const onChangeDataUserForRegistration = (
        registrationInformation: UserDataForRegistration,
    ) => {
        setUserDataForRegistration((prevData: UserDataForRegistration) => ({
            ...prevData,
            ...registrationInformation,
        }));
    };

    const onChangeClearDataUserForRegistration = () => {
        setUserDataForRegistration({} as UserDataForRegistration);
    };

    const onSaveUser = async (data: UserDataForRegistration) => {
        createUserWithEmailAndPassword(
            authFirebase,
            data.email ?? "",
            data.password ?? "",
        )
            .then(async response => {
                try {
                    await setDoc(
                        doc(getFirestore(), "users", response.user.uid),
                        {
                            name: data.name,
                            email: data.email,
                            photoUrl: response.user.photoURL,
                            uid: response.user.uid,
                        },
                    );
                } catch (error) {
                    throw error;
                }
            })
            .catch(error => {
                throw error;
            });
    };

    const contextValue = useMemo(
        () => ({
            onChangeDataUserForRegistration,
            onChangeClearDataUserForRegistration,
            onSaveUser,
            userDataForRegistration,
        }),
        [userDataForRegistration],
    );

    return (
        <RegistrationContext.Provider value={contextValue}>
            {children}
        </RegistrationContext.Provider>
    );
};
