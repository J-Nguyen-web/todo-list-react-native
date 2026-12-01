import { createStackNavigator } from "@react-navigation/stack";
import MyCategories from "../screens/MyCategories.jsx";
import ProfileScreen from "../screens/ProfileScreen.jsx";
import ThemeEditorScreen from "../screens/ThemeEditorScreen.jsx";

const Stack = createStackNavigator();

export default function ProfileNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen 
                name="Profile"
                component={ProfileScreen}
                options={{
                    headerShown: false,
                    title: "My Section",
                    headerTitleAlign: 'center',
                }}
            />
            <Stack.Screen 
                name="MyCategories"
                component={MyCategories}
                options={{
                    headerShown: false,
                    title: "My Section",
                    headerTitleAlign: 'center',
                }}
            />
                        <Stack.Screen 
                name="ThemeEditorScreen"
                component={ThemeEditorScreen}
                options={{
                    headerShown: false,
                    title: "My Section",
                    headerTitleAlign: 'center',
                }}
            />
            {/* <Stack.Screen 
                name="Import"
                component={}
            />
            <Stack.Screen 
                name="Export"
                component={}
            /> */}
        </Stack.Navigator>
    );
}