import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/Login';
import Route from './enum'
import { AppStackParamAuthList } from './types';
import RegisterName from '../screens/Register/RegisterName';
import RegisterPassword from '../screens/Register/RegisterPassword';
import RegisterEmail from '../screens/Register/RegisterEmail';
import RegisterCompleted from '../screens/Register/RegisterCompleted';
import Initial from '../screens/Initial';
import { Animated } from 'react-native';

const Stack = createNativeStackNavigator<AppStackParamAuthList>();

const AuthStack = () => {
  return (
    <Stack.Navigator 
        initialRouteName={Route.Initial}
        screenOptions={{
            headerShown: false,
            animation: 'ios_from_right'
        }}
    >
      <Stack.Screen name={Route.Login} component={Login} />
      <Stack.Screen name={Route.RegisterName} component={RegisterName} />
      <Stack.Screen name={Route.RegisterEmail} component={RegisterEmail} />
      <Stack.Screen name={Route.RegisterPassword} component={RegisterPassword} />
      <Stack.Screen name={Route.RegisterCompleted} component={RegisterCompleted} />
      <Stack.Screen name={Route.Initial} component={Initial} />
    </Stack.Navigator>
  );
}

export default AuthStack;