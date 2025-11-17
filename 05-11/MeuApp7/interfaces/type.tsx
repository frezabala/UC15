import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp, ParamListBase } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import type { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs';

// export interface DrawerParamsList extends ParamListBase {
//   Home: undefined;
//   Profile: {}
//   About: undefined
// };

// export interface HomeScreenPropsDrawer{
//      navigation: DrawerNavigationProp<DrawerParamsList, 'Home'>;
// }

// export interface AboutScreenPropsDrawer{
//     navigation: DrawerNavigationProp<DrawerParamsList, 'About'>;

// }


export interface TopTabsParamsList extends ParamListBase {
  Home: undefined;
  About: undefined
};

export interface HomeScreenPropsTop{
     navigation: MaterialTopTabNavigationProp<TopTabsParamsList, 'Home'>;
}

export interface AboutScreenPropsTop{
    navigation: DrawerNavigationProp<TopTabsParamsList, 'About'>;

}

