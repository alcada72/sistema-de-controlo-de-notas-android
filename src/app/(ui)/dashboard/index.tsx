import Profile from "@/components/dashboard/profile";
import ToatalRowList from "@/components/dashboard/totalRow-list";
import GeneralHeader from "@/components/ui/GeneralHeader";
import { colors } from "@/styles/colors";

import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView
      edges={["left", "right", "top"]}
      style={{ backgroundColor: colors.slate[100], flex: 1, height: "100%" }}
    >
      <View style={{ flex: 1 }}>
        <GeneralHeader>
          <Text
            allowFontScaling={false}
            numberOfLines={1}
            style={{
              color: colors.slate[100],
              fontSize: 23,
              textAlign: "center",
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: 1.5,
            }}
          >
            DashBoard
          </Text>
        </GeneralHeader>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            gap: 12,
            paddingTop: 5,
            paddingBottom: 24,
            flex: 1,
          }}
        >
          <Profile />
          <ToatalRowList />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
