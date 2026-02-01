import RecenteSearchList from "@/components/search/recentSearchList";
import { colors } from "@/styles/colors";
import { Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const { height } = Dimensions.get("window");
export default function Search() {
  return (
    <SafeAreaView
      edges={["left", "right", "top"]}
      style={{ backgroundColor: colors.slate[100], flex: 1, height }}
    >
      <RecenteSearchList />
    </SafeAreaView>
  );
}
