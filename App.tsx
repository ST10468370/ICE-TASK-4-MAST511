import React, { useState} from "react";
import { View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
} from "react-native";

// Vowel Count
function countVowels(name: string): number {
  const vowels = "aeiouAEIOU";
  return Array.from(name).filter((char) => vowels.includes(char)).length;
}

// Consonant Count
function countConsonants(name: string): number {
  const letters = Array.from(name).filter((char) => /[a-zA-Z]/.test(char));
  const vowels = "aeiouAEIOU";
  return letters.filter((char) => !vowels.includes(char)).length;
}

// Name Length
function getNameLength(name: string): number {
  return name.length;
}

export default function App() {
  const [name, setName] = useState('');
  const [results, setResults] = useState<{vowels: number; consonants: number; length: number} | null>(null);

  const handleCalculate = () =>{
    const trimmed = name.trim();
    if (trimmed === '') {
      alert('Please enter a name.');
      return;
    }

    const vowels = countVowels(trimmed);
    const consonants = countConsonants(trimmed);
    const length = getNameLength(trimmed);

    setResults({ vowels, consonants, length });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Name Analysis App</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
      />
      <Button title="Calculate" onPress={handleCalculate} />

      {results && (
        <View style={styles.results}>
          <Text>Vowels: {results.vowels}</Text>
          <Text>Consonants: {results.consonants}</Text>
          <Text>Length: {results.length}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 10,
    fontSize: 16,
    marginBottom: 16,
  },
  results: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },

  });