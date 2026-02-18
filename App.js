import { useState } from "react";
import { StyleSheet, View, TextInput } from "react-native";
import Counter from "./Counter";
import Profile from "./Profile";

export default function App() {
  const [count, setCount] = useState(0);

  const [inputName, setInputName] = useState("");
  const [profileName, setProfileName] = useState("Anonymous");
  const [profileAge, setProfileAge] = useState(0);

  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => setCount(count - 1);

  const handlePassValue = () => {
    const finalName = inputName.trim() === "" ? "Anonymous" : inputName;
    setProfileName(finalName);
    setProfileAge(count);
  };

  return (
    <View style={styles.container}>
      <Profile name={profileName} age={profileAge} />

      <Counter
        value={count}
        handleIncrement={handleIncrement}
        handleDecrement={handleDecrement}
        handlePassValue={handlePassValue}
      />

      <TextInput
        placeholder="Input your name here"
        value={inputName}
        onChangeText={setInputName}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    width: 260,
    borderWidth: 1,
    borderColor: "#333",
    padding: 12,
    marginTop: 20,
    fontSize: 16,
  },
});
