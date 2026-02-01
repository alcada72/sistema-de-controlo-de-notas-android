import Decisions from "@/components/auth/decisions";
import imagePath from "@/constant/imagePath";
import { colors } from "@/styles/colors";
import { FontAwesome } from "@expo/vector-icons";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const { height, width } = Dimensions.get("window");
export default function Signin() {
  return (
    <SafeAreaView
      style={{ height, backgroundColor: colors.slate[100], flex: 1 }}
    >
      <View
        style={{
          gap: 10,
          backgroundColor: colors.blue[900],
          height: height * 0.2,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Image
          source={imagePath.logo}
          style={{ width: 100, height: 100, resizeMode: "cover" }}
          width={50}
          height={50}
        />
        <Text
          allowFontScaling={false}
          style={{
            fontSize: 28,
            fontWeight: "700",
            textAlign: "center",
            color: colors.slate[100],
          }}
        >
          Bem-vindo 😃
        </Text>
        <Text
          allowFontScaling={false}
          style={{
            fontSize: 14,
            fontWeight: "400",
            textAlign: "center",
            color: colors.slate[200],
          }}
        >
          Não partilhe os seus dados com mais ninguem
        </Text>
      </View>

      <ScrollView
        style={{
          flex: 1,
          width,
          height: "100%",
          backgroundColor: colors.slate[100],
        }}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            width,
            height: height - 200,
            flex: 1,
            backgroundColor: colors.slate[100],
            paddingHorizontal: 20,
            justifyContent: "space-between",
          }}
        >
          <Decisions />

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TouchableOpacity
              activeOpacity={0.7}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
              }}
            >
              <FontAwesome
                name="question-circle"
                color={colors.blue[900]}
                size={15}
              />

              <Text
                allowFontScaling={false}
                style={{ fontSize: 14, color: colors.blue[900] }}
              >
                Precisa de ajuda?
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
