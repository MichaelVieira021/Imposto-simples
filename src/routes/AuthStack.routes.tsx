import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/Login';
import Route from './enum'
import { AppStackParamAuthList } from './types';

const Stack = createNativeStackNavigator<AppStackParamAuthList>();

const AuthStack = () => {
  return (
    <Stack.Navigator 
        initialRouteName={Route.Login}
        screenOptions={{
            headerShown: false
        }}
    >
      <Stack.Screen name={Route.Login} component={Login} />
    </Stack.Navigator>
  );
}

export default AuthStack;