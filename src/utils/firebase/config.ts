import { getAuth } from "@react-native-firebase/auth";
import { initializeApp } from "@react-native-firebase/app";
import { Config } from "react-native-config";

const firebaseConfig = {
    apiKey: Config.API_KEY,
    projectId: Config.PROJECT_ID,
    appId: Config.APP_ID,
};

const configFirebase = initializeApp(firebaseConfig);
const authFirebase = getAuth(configFirebase);
authFirebase.languageCode = "pt";

export { authFirebase };
