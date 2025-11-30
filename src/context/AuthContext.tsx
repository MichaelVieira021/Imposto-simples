import {
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signOut,
} from "@react-native-firebase/auth";
import { createContext, useMemo, useState } from "react";
import { authFirebase } from "../utils/firebase/config";
import { doc, getDoc, getFirestore } from "@react-native-firebase/firestore";

interface UserData {
    name?: string | null;
    email?: string | null;
}

interface AuthData {
    uid?: string;
}

interface IContextAuth {
    user: UserData;
    auth: AuthData | null;
    logouth: () => void;
    handlerSignIn: (email: string, password: string) => Promise<void>;
    handlerForgotPassword: (email: string) => Promise<void>;
}

interface IProviderContext {
    children: React.ReactNode;
}

export const AuthContext = createContext<IContextAuth>({
    user: {},
    auth: {},
    logouth: () => {},
    handlerSignIn: () => Promise.resolve(),
    handlerForgotPassword: () => Promise.resolve(),
});

export const AuthProvider: React.FC<IProviderContext> = ({ children }) => {
    const [user, setUser] = useState<UserData>({});
    const [auth, setAuth] = useState<AuthData | null>(null);

    const handlerSignIn = async (email: string, password: string) => {
        await signInWithEmailAndPassword(authFirebase, email, password)
            .then(async response => {
                await getDoc(doc(getFirestore(), "users", response.user.uid))
                    .then(res => {
                        console.log(response);

                        const teste: any = res.data();
                        setUser({ email: teste.email, name: teste.name });
                        setAuth({ uid: teste.uid });
                    })
                    .catch(error => {
                        throw error;
                    });
            })
            .catch(error => {
                throw error;
            });
    };

    const handlerForgotPassword = async (email: string) => {
        await sendPasswordResetEmail(authFirebase, email)
            .then(() => {
                return "sucesso";
            })
            .catch(error => {
                throw error;
            });
    };

    const logouth = () => {
        signOut(authFirebase);
        setAuth(null);
        setUser({});
    };

    const contextValue = useMemo(
        () => ({
            user,
            auth,
            handlerSignIn,
            logouth,
            handlerForgotPassword,
        }),
        [user, auth],
    );

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};
