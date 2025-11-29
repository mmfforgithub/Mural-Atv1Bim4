// App principal do mural de fotos (TypeScript)
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import FeedScreen from './screens/FeedScreen';
import NewPostScreen from './screens/NewPostScreen';

export type RootStackParamList = {
  Mural: undefined;
  'Novo Post': undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Mural" component={FeedScreen} />
        <Stack.Screen name="Novo Post" component={NewPostScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
