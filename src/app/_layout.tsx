import SuspenseAwait from "@/components/ui/suspense-await";
import { initializeDatabase } from "@/services/database/DataBaseInit";
import { colors } from "@/styles/colors";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { Suspense } from "react";

export default function Layout() {
  return (
    <>
      <StatusBar
        animated
        backgroundColor={colors.blue[900]}
        translucent
        networkActivityIndicatorVisible
        style="dark"
      />
      <Suspense fallback={<SuspenseAwait />}>
        <SQLiteProvider
          databaseName={"AppDataBase.db"}
          onInit={initializeDatabase}
          useSuspense
        >
          <StatusBar  style="dark" />
          <Stack
            initialRouteName={"(auth)"}
            screenOptions={{
              headerShown: false,
            }}
          >
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
          </Stack>
        </SQLiteProvider>
      </Suspense>
    </>
  );
}
