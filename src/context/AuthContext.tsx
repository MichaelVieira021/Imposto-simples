import {
    onAuthStateChanged,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signOut,
} from "@react-native-firebase/auth";
import { createContext, useEffect, useMemo, useState } from "react";
import { authFirebase } from "../utils/firebase/config";
import { doc, getDoc, getFirestore } from "@react-native-firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEEP_LOGGED_KEY = "@ImpostoSimples:keepLogged";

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
    isLoading: boolean;
    logouth: () => void;
    handlerSignIn: (
        email: string,
        password: string,
        keepLogged: boolean,
    ) => Promise<void>;
    handlerForgotPassword: (email: string) => Promise<void>;
}

interface IProviderContext {
    children: React.ReactNode;
}

export const AuthContext = createContext<IContextAuth>({
    user: {},
    auth: {},
    isLoading: true,
    logouth: () => {},
    handlerSignIn: () => Promise.resolve(),
    handlerForgotPassword: () => Promise.resolve(),
});

export const AuthProvider: React.FC<IProviderContext> = ({ children }) => {
    const [user, setUser] = useState<UserData>({});
    const [auth, setAuth] = useState<AuthData | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(
            authFirebase,
            async (firebaseUser: any) => {
                if (firebaseUser) {
                    const keepLogged = await AsyncStorage.getItem(
                        KEEP_LOGGED_KEY,
                    );

                    if (keepLogged === "false") {
                        await signOut(authFirebase);
                        setAuth(null);
                        setUser({});
                        await AsyncStorage.removeItem(KEEP_LOGGED_KEY);
                    } else {
                        try {
                            const userDoc = await getDoc(
                                doc(getFirestore(), "users", firebaseUser.uid),
                            );
                            if (userDoc.exists) {
                                const userData: any = userDoc.data();
                                setUser({
                                    email: userData.email,
                                    name: userData.name,
                                });
                                setAuth({ uid: firebaseUser.uid });
                            }
                        } catch (error) {
                            console.error(
                                "Erro ao recuperar dados do usuário:",
                                error,
                            );
                        }
                    }
                } else {
                    setAuth(null);
                    setUser({});
                }
                setIsLoading(false);
            },
        );

        return () => unsubscribe();
    }, []);

    const handlerSignIn = async (
        email: string,
        password: string,
        keepLogged: boolean,
    ) => {
        await AsyncStorage.setItem(
            KEEP_LOGGED_KEY,
            keepLogged ? "true" : "false",
        );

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

    const logouth = async () => {
        await AsyncStorage.removeItem(KEEP_LOGGED_KEY);
        signOut(authFirebase);
        setAuth(null);
        setUser({});
    };

    const contextValue = useMemo(
        () => ({
            user,
            auth,
            isLoading,
            handlerSignIn,
            logouth,
            handlerForgotPassword,
        }),
        [user, auth, isLoading],
    );

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};
