import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp, ParamListBase } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

export interface BottonTabsParamsList  extends ParamListBase {
  Home: undefined;
  About: undefined
};

export interface ScreenProps{
     navigation: BottomTabNavigationProp<BottonTabsParamsList, 'Home'>;
}

export interface AboutScreenProps{
    navigation: NativeStackNavigationProp<BottonTabsParamsList, 'About'>;

}


