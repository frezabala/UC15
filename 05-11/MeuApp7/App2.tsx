import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "./screens/HomeScreen";
import { BottonTabsParamsList } from "./interfaces/NavegationInterfaces";
import AboutScreen from "./screens/AboutScreen";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { TopTabsParamsList } from "./interfaces/type";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

//const Tab = createBottomTabNavigator<BottonTabsParamsList>();
//const Drawer = createDrawerNavigator<TopTabsParamsList>();
const TopTab = createMaterialTopTabNavigator<TopTabsParamsList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <NavigationContainer>
          <TopTab.Navigator
            screenOptions={{
              tabBarActiveTintColor: "blue",
              tabBarInactiveTintColor: "gray",
              tabBarStyle: { height: 60 },
              tabBarLabelStyle: { fontSize: 14 },
            }}
          />
        <TopTab.Screen name="Home" component={HomeScreen} />
        <TopTab.Screen name="About" component={AboutScreen} />
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

{
  /*   TABS
    <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Home') iconName = 'home-outline';
            if (route.name === 'About') iconName = 'help-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "blue", 
          tabBarInactiveTintColor: "gray",
          tabBarStyle: {height: 60},
          tabBarLabelStyle: {fontSize: 14}
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="About" component={AboutScreen} />
      </Tab.Navigator>
       DRAWER 
      <NavigationContainer>
     <Drawer.Navigator>
        <Drawer.Screen name="Home" component={HomeScreen}/>
         <Drawer.Screen name="About" component={AboutScreen} />
     </Drawer.Navigator>
    </NavigationContainer> */
}
