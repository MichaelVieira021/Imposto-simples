# 📱 Imposto Simples

![React Native](https://img.shields.io/badge/React%20Native-0.78.0-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0.4-3178C6?logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-21.12.3-FFCA28?logo=firebase&logoColor=black)
![License](https://img.shields.io/badge/License-Private-red)

**Aplicativo mobile para cálculo de impostos brasileiros com foco em simplicidade e precisão.**

O **Imposto Simples** é uma solução React Native que permite calcular de forma rápida e precisa diferentes tipos de impostos brasileiros, começando com o cálculo de INSS baseado nas alíquotas de 2025.

## 📸 Preview

<div align="center">
  <img src="print-register.png" alt="Tela de Cálculo INSS" width="300">
  <img src="print-pass.png" alt="Tela de Cálculo INSS" width="300">
  <img src="print-inss.png" alt="Tela de Cálculo INSS" width="300">
  <p><em>Calculadora de INSS com barra de progresso visual</em></p>
</div>

## ✨ Funcionalidades

-   🧮 **Calculadora de INSS** - Cálculo automático baseado nas faixas de 2025
-   📊 **Barra Visual de Alíquotas** - Visualização do progresso entre as faixas de contribuição
-   🔐 **Autenticação Firebase** - Login seguro com email e senha
-   👤 **Gestão de Usuários** - Perfil completo com avatar personalizado
-   📱 **Interface Responsiva** - Design otimizado para iOS e Android
-   🌙 **SafeArea Inteligente** - Adaptação automática para diferentes dispositivos

## 🛠️ Tecnologias

### Core

-   **React Native** 0.78.0
-   **TypeScript** 5.0.4
-   **React Navigation** 7.x
-   **React Hook Form** + **Zod** para validações

### Backend & Storage

-   **Firebase Auth** - Autenticação de usuários
-   **Cloud Firestore** - Base de dados das faixas de INSS

### UI & UX

-   **React Native Safe Area Context** - Gerenciamento de áreas seguras
-   **Lucide React Native** - Ícones modernos e consistentes
-   **Lottie** - Animações fluidas
-   **React Native SVG** - Ícones vetoriziais personalizados

### Desenvolvimento

-   **ESLint** + **Prettier** - Qualidade e formatação de código
-   **Jest** - Testes unitários
-   **Metro** - Bundler otimizado
-   **TypeScript Config** - Tipagem estrita

## 🚀 Instalação

### Pré-requisitos

-   Node.js ≥ 18
-   Yarn 4.1.1+
-   React Native CLI
-   Xcode (iOS) / Android Studio (Android)

### Configuração

```bash
# Clone o repositório
git clone https://github.com/MichaelVieira021/Imposto-simples.git
cd Imposto-simples

# Instale as dependências
yarn install

# iOS - Instale pods
cd ios && pod install && cd ..
```

### Executar

```bash
# Iniciar Metro bundler
yarn start

# iOS
yarn ios

# Android
yarn android
```

## 🧪 Scripts Disponíveis

```bash
# Desenvolvimento
yarn start          # Inicia Metro bundler
yarn start:reset    # Inicia com cache limpo
yarn ios           # Executa no iOS
yarn android       # Executa no Android

# Qualidade de Código
yarn fix           # ESLint + Prettier (recomendado)
yarn check         # Verificação completa (CI-ready)
yarn typecheck     # Verificação de tipos TypeScript
yarn test          # Executa testes Jest

# CI/CD
yarn ci            # Pipeline completa para integração contínua
```

## 📋 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Page/           # Wrapper SafeArea customizável
│   ├── UserHeader/     # Header com avatar e logout
│   ├── FormInput/      # Input com validação
│   └── ...
├── screens/            # Telas da aplicação
│   ├── INSS/          # Calculadora de INSS
│   ├── Home/          # Tela principal
│   ├── Login/         # Autenticação
│   └── ...
├── services/          # Integração Firebase
├── utils/            # Utilitários (formatação, etc)
├── context/          # Context API (Auth, Registration)
├── routes/           # Navegação da aplicação
└── styles/           # Design system (cores, tipografia)
```

## 📊 Funcionalidades Implementadas

### ✅ Calculadora INSS 2025

-   Faixas de contribuição atualizadas
-   Cálculo preciso com teto máximo
-   Barra visual de progresso
-   Interface intuitiva com formatação monetária

### ✅ Sistema de Autenticação

-   Login com email/senha
-   Registro de novos usuários
-   Recuperação de senha
-   Gestão de sessão

### ✅ Componente Page Universal

-   SafeArea configurável por tela
-   StatusBar automática
-   Background customizável
-   Edges personalizáveis

## 🎯 Próximas Features

-   📈 Outros tipos de impostos (IR, ISS, ICMS)
-   💾 Histórico de cálculos
-   📤 Compartilhamento de resultados
-   🌙 Modo escuro
-   📊 Dashboard analítico

## 📄 License

Projeto privado - Todos os direitos reservados.

---

<div align="center">
  <strong>Desenvolvido por <a href="https://github.com/MichaelVieira021">Michael Vieira</a></strong>
</div>
