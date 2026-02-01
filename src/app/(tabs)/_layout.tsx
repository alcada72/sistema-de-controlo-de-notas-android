import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      initialRouteName="index"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        sceneStyle: {
          backgroundColor: colors.slate[900],
          elevation: 0,
        },
        tabBarActiveTintColor: colors.slate[100],
        tabBarInactiveTintColor: colors.slate[400],
        tabBarAllowFontScaling: false,
        tabBarStyle: {
          backgroundColor: colors.blue[900],
          borderTopColor: colors.blue[800],
          borderTopWidth: 0.9,
          elevation: 0,
          alignItems: "center",
          justifyContent: "center",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => (
            <Feather name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarLabel: "Pesquisar",
          tabBarIcon: ({ color, size }) => (
            <Feather name="search" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
