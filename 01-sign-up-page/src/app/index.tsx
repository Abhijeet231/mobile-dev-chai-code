import {
  Text,
  View,
  StyleSheet,
  Image,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Entypo from "@expo/vector-icons/Entypo";
import Fontisto from "@expo/vector-icons/Fontisto";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import AntDesign from "@expo/vector-icons/AntDesign";

export default function Index() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          style={{ flex: 1, padding: 5 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            contentContainerStyle={{
              flexGrow: 1,
              padding: 5,
            }}
            keyboardShouldPersistTaps="handled"
          >
            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: 20,
                }}
              >
                <Entypo name="user" size={24} color={"black"} />
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: 20,
                }}
              >
                <View
                  style={{ alignItems: "center", justifyContent: "center" }}
                >
                  <Text
                    style={{
                      color: "green",
                      marginLeft: 5,
                      fontWeight: "bold",
                      fontSize: 20,
                    }}
                  >
                    {" "}
                    Sign Up{" "}
                  </Text>

                  <Text
                    style={{
                      color: "#3f4a21",
                      marginLeft: 5,
                      fontSize: 14,
                      marginTop: 5,
                    }}
                  >
                    Create an account, It's free.
                  </Text>
                </View>
              </View>

              {/* Email Input*/}
              <View style={{ margin: 15 }}>
                <Text
                  style={{
                    marginTop: 30,
                    fontWeight: "700",
                    color: "gray",
                    margin: 10,
                  }}
                >
                  Email Address
                </Text>

                <View style={styles.inputContainer}>
                  <Fontisto color={"green"} size={20} name="email" />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter Your Email..."
                  />
                </View>
              </View>

              {/* Password Input*/}
              <View style={{ margin: 15 }}>
                <Text
                  style={{
                    fontWeight: "700",
                    color: "gray",
                    margin: 10,
                  }}
                >
                  Password
                </Text>

                <View style={styles.inputContainer}>
                  <Feather name="lock" size={20} color="green" />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter Your Password..."
                  />
                </View>
              </View>

              {/* Sign In Button */}
              <Pressable
                style={({ pressed }) => [
                  styles.signIn,
                  pressed && { opacity: 0.5 },
                ]}
                onPress={() => alert("User Sign In Successfully!")}
              >
                <Text style={styles.signInText}>Sign In</Text>
              </Pressable>

              <View style={styles.socials}>
                <View style={styles.socialItem}>
                  <Feather name="facebook" size={24} color="black" />
                </View>

                <View style={styles.socialItem}>
                  <AntDesign name="google" size={24} color="black" />
                </View>

                <View style={styles.socialItem}>
                  <Entypo name="instagram" size={24} color="black" />
                </View>
              </View>

              {/* End Section*/}
              <View
                style={{
                  marginTop: 35,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: 15,
                    color: "#666",
                  }}
                >
                  Already have an account?{" "}
                  <Text
                    style={{
                      color: "green",
                      fontWeight: "bold",
                    }}
                  >
                    Sign In
                  </Text>
                </Text>

                <Text
                  style={{
                    marginTop: 15,
                    color: "green",
                    fontWeight: "600",
                    fontSize: 14,
                  }}
                >
                  Forgot your password?
                </Text>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  input: {
    flex: 1,
    paddingVertical: 12,
    marginLeft: 10,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 15,
    paddingHorizontal: 10,
  },
  signIn: {
    backgroundColor: "#94f137",
    paddingVertical: 15,
    margin: 15,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  signInText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },
  socials: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 30,
    marginTop: 40,
  },
  socialItem: {
    borderWidth: 1,
    borderColor: "#d3d3d3",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
    justifyContent: "center",
  },
});
