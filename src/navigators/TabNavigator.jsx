import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import DailyScreen from "../screens/DailyScreen.jsx";
import CalendarScreen from "../screens/CalendarScreen.jsx";
import TaskCreateScreen from "../screens/TaskCreateScreen.jsx";
import ProfileScreen from "../screens/ProfileScreen.jsx";
import Settingscreen from "../screens/SettingScreen.jsx";
import { EvilIcons, Feather, FontAwesome, FontAwesome5, FontAwesome6, MaterialIcons } from "@expo/vector-icons";
import HomeNavigator from "./HomeNavigator.jsx";
import AllTaskScreen from "../screens/AllTaskScreen.jsx";
import ProfileNavigator from "./ProfileNavigator.jsx";

const Tabs = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tabs.Navigator 
            screenOptions={{
                tabBarStyle: {paddingTop:8 ,},
                tabBarLabelStyle: {fontSize: 14},
            }}
            backBehavior='history'>
                {/* that keep record of the last visited screens and decide where navigate.goBack() will lead
                that allows even Tab Screens(which are main top screens and there is nothing to go back to)
                to go back to the previously visited screen */}
            <Tabs.Screen name="HomeNavigator" component={HomeNavigator} options={{
                headerShown: false,
                title: "Daily",
                headerTitleAlign: 'center',
                tabBarActiveTintColor: '#000000',
                tabBarInactiveTintColor: '#000',
                tabBarIcon: ({ focused ,color, size}) => (
                    <MaterialIcons name="task-alt" size={ focused ? size+3 : size-3 } color= {color}
                    />
                ),                
            }}/>
            
            <Tabs.Screen name="CalendarNavigator" component={CalendarScreen} options={{
                headerShown: false,
                title: "Calendar",
                headerTitleAlign: 'center',
                tabBarActiveTintColor: '#000000',
                tabBarInactiveTintColor: '#000',
                tabBarIcon: ({ focused ,color, size}) => (
                    <EvilIcons name="calendar" size={ focused ? size+11 : size+9 } color= {color}
                    />
                ),                
            }}/>
            
            <Tabs.Screen name="TaskCreateNavigator" component={TaskCreateScreen} options={{
                headerShown: false,
                title: "Create",
                headerTitleAlign: 'center',
                tabBarActiveTintColor: '#000000',
                tabBarInactiveTintColor: '#000',
                tabBarIcon: ({ focused ,color, size}) => (
                    <MaterialIcons name="add-task" size={ focused ? size+3 : size+6 } color= {color}
                    />
                ),                
            }}/>
            
            <Tabs.Screen 
                name="AllTasks" 
                component={AllTaskScreen}
                listeners={({navigation}) => ({ // следи за събития за дадения път
                    tabPress: () => { // при натискане Таб-а ще се извърши 
                        navigation.setParams({ categoryId : null}) // залагане на стойност на параметър а след навигацията
                    }
                })}
                options={{
                    headerShown: false,
                    title: "All Tasks",
                    headerTitleAlign: 'center',
                    tabBarActiveTintColor: '#000000',
                    tabBarInactiveTintColor: '#000',
                    tabBarIcon: ({ focused ,color, size}) => (
                        // <Feather name="settings" size={ focused ? size+3 : size-3 } color={color}/>
                        <FontAwesome    name="tasks" size={focused ? size+3 : size -3 } color={color} />
                    ),
            }}/>

            <Tabs.Screen name="ProfileNavigator" component={ProfileNavigator} options={{
                headerShown: false,
                title: "Profile",
                headerTitleAlign: 'center',
                tabBarActiveTintColor: '#000000',
                tabBarInactiveTintColor: '#000',
                tabBarIcon: ({ focused ,color, size}) => (
                    <FontAwesome6 name="user" size={ focused ? size+3 : size-3 } color= {color}
                    />
                ),                
            }}/>
            
            
        </Tabs.Navigator>
    );
}