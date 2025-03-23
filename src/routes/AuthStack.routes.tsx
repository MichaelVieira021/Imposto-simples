import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/Login';
import Route from './enum'
import { AppStackParamAuthList } from './types';
import RegisterName from '../screens/Register/RegisterName';
import RegisterPassword from '../screens/Register/RegisterPassword';
import RegisterEmail from '../screens/Register/RegisterEmail';
import RegisterCompleted from '../screens/Register/RegisterCompleted';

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
      <Stack.Screen name={Route.RegisterName} component={RegisterName} />
      <Stack.Screen name={Route.RegisterEmail} component={RegisterEmail} />
      <Stack.Screen name={Route.RegisterPassword} component={RegisterPassword} />
      <Stack.Screen name={Route.RegisterCompleted} component={RegisterCompleted} />
    </Stack.Navigator>
  );
}

export default AuthStack;