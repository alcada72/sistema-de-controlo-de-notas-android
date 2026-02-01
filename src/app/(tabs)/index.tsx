import Header from "@/components/header";
import PageList from "@/components/page-list";
import RecentList from "@/components/recent-list";
import { colors } from "@/styles/colors";

import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView
      edges={["left", "right", "top"]}
      style={{ backgroundColor: colors.slate[100], flex: 1, height: "100%" }}
    >
      <View style={{ flex: 1 }}>
        <Header />
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop: 24,
            paddingBottom: 24,
          }}
        >
          <RecentList />
          <PageList />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
