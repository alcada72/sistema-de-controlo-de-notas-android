import { colors } from "@/styles/colors";
import { getId } from "@/utils/auth";
import React, { useEffect, useState } from "react";
import { View } from "react-native";
import SuspenseAwait from "../ui/suspense-await";
import SinginForm from "./signin-form";
import SignupForm from "./signup-form";

export default function Decisions() {
  const [isLogin, setIsLogin] = useState(true);
  const [isloading, setisloading] = useState(true);
  async function ifelse() {
    setisloading(true);
    const id = await getId();
    try {
      if (id) {
        setIsLogin(true);
      } else {
        setIsLogin(false);
      }
      setisloading(false);
    } catch (error) {
      console.log(error);
    } finally {
      setisloading(false);
    }
  }

  useEffect(() => {
    ifelse();
    return () => {
      ifelse();
    };
  }, []);

  if (isloading) {
    return (
      <View
        style={{
          flex: 1,
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 999,
          height: "100%",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: colors.blue[900],
        }}
      >
        <SuspenseAwait />
      </View>
    );
  }

  return <>{!isloading && isLogin ? <SinginForm /> : <SignupForm />}</>;
}
