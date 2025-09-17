import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const LoginScreen: React.FC = () => {
  const router = useRouter();
  const { isLoggedIn, login, logout } = useAuthStore();

  const handleAuthToggle = () => {
    if (isLoggedIn) {
      console.log('Logging out');
      logout();
    } else {
      console.log('Logging in');
      login();
    }
    router.push('/(tabs)/home'); // Перенаправляем на главный экран
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {isLoggedIn ? 'Вы авторизованы' : 'Авторизация'}
      </Text>
      <Button
        variant="primary"
        size="lg"
        onClick={handleAuthToggle}
      >
        {isLoggedIn ? 'Выйти' : 'Войти'}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 24,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    maxWidth: 300,
  },
});

export default LoginScreen;