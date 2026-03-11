import { useState } from "react";
import {
    Alert,
    Keyboard,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    TouchableWithoutFeedback
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const isFormValid =
  name.trim() !== "" &&
  email.trim() !== "" &&
  phone.trim() !== "" &&
  address.trim() !== "";

  const handleSubmit = () => {
    if (name !== "" && email !== "" && phone !== "" && address !== "") {
      Alert.alert(`Form submitted by ${name}`);
    } else {
      Alert.alert("Form not submitted. Please check input");
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.container}
        enableOnAndroid={true}
        extraScrollHeight={20}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.label}>Enter name:</Text>
        <TextInput
          style={styles.input}
          placeholder="Eks. Jesper Hansen"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Enter email:</Text>
        <TextInput
          autoCapitalize="none"
          style={styles.input}
          placeholder="Eks. jesper@gmail.com"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Enter phone:</Text>
        <TextInput
          style={styles.input}
          placeholder="Eks. 20305070"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <Text style={styles.label}>Enter address:</Text>
        <TextInput
          style={styles.input}
          placeholder="Eks. Vestergade 12"
          value={address}
          onChangeText={setAddress}
        />

        <Pressable
        disabled={!isFormValid}
        onPress={handleSubmit}
        style={({ pressed }) => [
            styles.button,
            !isFormValid && styles.buttonDisabled,
            pressed && isFormValid && { opacity: 0.7 }
        ]}
        >
            <Text style={styles.buttonText}>Indsend</Text>
        </Pressable>

      </KeyboardAwareScrollView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  label: {
    marginTop: 12,
    marginBottom: 4,
    fontSize: 16,
    fontWeight: "500",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: "#fff",
  },

  button: {
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  buttonDisabled: {
    backgroundColor: "#aaa"
  }

});