import { StyleSheet, Text, View } from 'react-native';

// Stock styling until DESIGN.md has a direction.
export default function Home() {
  return (
    <View style={styles.container}>
      <Text>Project scaffold. Screens are added one module at a time.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
});
