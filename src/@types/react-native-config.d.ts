declare module 'react-native-config' {
    export interface NativeConfig {
        API_KEY: string;
        PROJECT_ID: string;
        APP_ID: string;
    }
    
    export const Config: NativeConfig
    export default Config
  }