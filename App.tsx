import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import NewTask from './src/screens/NewTask';

const Stack = createNativeStackNavigator();

// Ponto de entrada — configura a navegação entre telas
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle:      { backgroundColor: 'rgb(5, 5, 5)' },
          headerTintColor:  '#E2E8F0',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home"    component={HomeScreen} options={{ title: 'TaskApp' }} />
        <Stack.Screen name="NewTask" component={NewTask}    options={{ title: 'Tarefa'  }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}