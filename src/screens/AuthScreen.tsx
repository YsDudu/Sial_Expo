import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { BackgroundShapes } from '../components/BackgroundShapes';
import { LoginForm } from '../components/LoginForm';
import { RegisterForm } from '../components/RegisterForm';

type AuthView = "login" | "register";

export default function AuthScreen() {
  const [view, setView] = useState<AuthView>("login");

  return (
    <SafeAreaView style={styles.container}>
      <BackgroundShapes />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image
              source={{ uri: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo_site-gG5GVt1AZFjvt3aAWmenHKcb8EB92W.png' }}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          {/* Title and Subtitle */}
          <View style={styles.headerContainer}>
            {view === "login" ? (
              <>
                <Text style={styles.title}>Bem-vindo ao Sail</Text>
                <Text style={styles.subtitle}>Seu auxiliar inteligente de vendas</Text>
              </>
            ) : (
              <>
                <Text style={styles.title}>Criar Conta</Text>
                <Text style={styles.subtitle}>Comece a impulsionar suas vendas</Text>
              </>
            )}
          </View>

          {/* Form Container */}
          <View style={styles.formContainer}>
            {view === "login" ? (
              <LoginForm onSwitchToRegister={() => setView("register")} />
            ) : (
              <RegisterForm onSwitchToLogin={() => setView("login")} />
            )}
          </View>

          {/* Safe area spacing */}
          <View style={styles.footerSpacing} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4FBF7',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 24,
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 32,
  },
  logo: {
    width: 180,
    height: 80,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
    maxWidth: 400,
  },
  footerSpacing: {
    height: 32,
  },
});
