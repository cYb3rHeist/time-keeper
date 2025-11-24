import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Pressable, View } from "react-native";
import { Feather } from "@expo/vector-icons";

import { getCommonScreenOptions } from "./screenOptions";
import { useTheme } from "@/hooks/useTheme";
import { HeaderTitle } from "@/components/HeaderTitle";

import MilestoneListScreen from "@/screens/MilestoneListScreen";
import AddEditMilestoneScreen from "@/screens/AddEditMilestoneScreen";
import SettingsScreen from "@/screens/SettingsScreen";

export type RootStackParamList = {
  MilestoneList: undefined;
  AddEditMilestone: { milestoneId?: string };
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={getCommonScreenOptions({ theme, isDark, transparent: true })}
    >
      <Stack.Screen
        name="MilestoneList"
        component={MilestoneListScreen}
        options={({ navigation }) => ({
          headerTitle: () => <HeaderTitle title="Milestones" />,
          headerRight: () => (
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Pressable
                onPress={() => navigation.navigate("AddEditMilestone", {})}
                style={{ marginRight: 16 }}
              >
                <Feather name="plus" size={24} color={theme.text} />
              </Pressable>
              <Pressable onPress={() => navigation.navigate("Settings")}>
                <Feather name="settings" size={24} color={theme.text} />
              </Pressable>
            </View>
          ),
        })}
      />
      <Stack.Screen
        name="AddEditMilestone"
        component={AddEditMilestoneScreen}
        options={{
          presentation: "modal",
          headerTitle: "Add Milestone",
        }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={getCommonScreenOptions({ theme, isDark, transparent: false })}
      />
    </Stack.Navigator>
  );
}
