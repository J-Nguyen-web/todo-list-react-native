import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import RootNavigator from './src/navigators/RootNavigator.jsx';
import { CategoryProvider } from './src/context/CategoryContext.js';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { enableScreens } from 'react-native-screens';
import { NavigationContainer } from '@react-navigation/native';
import { SQLiteProvider } from 'expo-sqlite';
import { migrateDbIfNeeded } from './src/database/migrations.js';
import { TaskProvider } from './src/context/TaskContext.js';
import { ThemeProvider } from './src/context/ThemeContext.js';

enableScreens();

export default function App() {
  return (
    <SQLiteProvider
        databaseName='todo.db'
        // actual database persist file
        onInit={migrateDbIfNeeded}
    >
        <CategoryProvider>
            <TaskProvider>
                <ThemeProvider>
                    <SafeAreaProvider>
                        <NavigationContainer>
                            <StatusBar style='auto'/>
                                <RootNavigator />
                        </NavigationContainer>
                    </SafeAreaProvider>
                </ThemeProvider>
            </TaskProvider>
        </CategoryProvider>        
    </SQLiteProvider>


  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
