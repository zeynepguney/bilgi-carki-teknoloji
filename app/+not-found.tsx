import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Bulunamadı' }} />
      <View style={styles.container}>
        <Text style={styles.title}>Bu ekran yok.</Text>
        <Link href="/" style={styles.link}>
          Ana menüye dön
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#FFF8F1',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
  },
  link: {
    marginTop: 16,
    fontSize: 16,
    color: '#C2410C',
    fontWeight: '700',
  },
});
