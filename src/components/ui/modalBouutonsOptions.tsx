import { colors } from "@/styles/colors";
import React from "react";
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Button from "./button";
type Props = {
  show:boolean,
  title: string;
  disebleDeleteButton?:boolean,
  decriptions?: string;
  handleComfirm: () => void;
  handleCancel: () => void;
};
const { width, height } = Dimensions.get("window");
export default function ModalBouttonsOptions({
  handleComfirm,
  handleCancel,
  title,
  decriptions,
  show,
  disebleDeleteButton
}: Props) {
  return (
    <Modal
      statusBarTranslucent
      visible={show}
      animationType="fade"
      style={s.Modal}
      backdropColor={"rgba(0,0,0,0.5)"}
    >
      <View style={s.bottomSheet}>
        <View style={s.cardModal}>
          <ScrollView
            showsHorizontalScrollIndicator={false}
            style={{
              flex: 1,
              height: "100%",
              width: "100%",
              alignSelf: "center",
              alignContent: "center",
              flexDirection: "column",
            }}
          >
            <View
              style={{
                flex: 1,
                gap: 19,
                width: "100%",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text allowFontScaling={false} style={s.titleModal}>
                {title}
              </Text>
              <Text allowFontScaling={false} style={s.subTittileModal}>
                {decriptions}
              </Text>
              <View style={{ width: "100%", gap: 12 }}></View>
              <View
                style={{
                  width: "100%",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 16,
                  justifyContent: "space-between",
                }}
              >
                <Button
                  style={{
                    flexDirection: "row",
                    gap: 10,
                    alignItems: "center",
                    borderRadius: 12,
                    flex: 1,
                    backgroundColor: colors.red[800],
                    padding: 10,
                  }}
                  disabled={disebleDeleteButton}
                  onclick={handleComfirm}
                  label={"Eliminar"}
                />
                <Button label={"Cancelar"} onclick={handleCancel} />
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  Modal: {
    flex: 1,
    height,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    marginVertical: 0,
    marginHorizontal: "auto",
    alignSelf: "center",
    alignContent: "center",
    zIndex: 12,
  },
  bottomSheet: {
    width: "100%",
    height: "100%",
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    alignContent: "center",
    zIndex: 11,
  },
  titleModal: {
    color:colors.red[900],
    fontSize: 25,
    fontWeight: "600",
    textAlign: "center",
  },

  subTittileModal: {
    fontSize: 17,
    fontWeight: "500",
    textAlign: "center",
  },

  cardModal: {
    backgroundColor: colors.slate[100],
    padding: 10,
    width: width * 0.9,
    height: height * 0.3+30,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 13,
    elevation: 16,
  },
});
