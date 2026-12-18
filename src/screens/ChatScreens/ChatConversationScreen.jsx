import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ChatInput from '../../components/ui/ChatInput';
import ChatMessage from '../../components/ui/ChatMessage';
import ConversationHeader from '../../components/ui/ConversationHeader';
import COLORS from '../../constants/colors';
import { scaleHeight } from '../../utils/responsive';

const ChatConversationScreen = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeAreaContainer}>
        <KeyboardAvoidingView
          style={styles.avoidingView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ConversationHeader />
          <View style={styles.messageWrapper}>
            <ChatMessage />
          </View>
          <ChatInput />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

export default ChatConversationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeAreaContainer: {
    flex: 1,
    backgroundColor: COLORS.primaryColor,
  },
  avoidingView: {
    flex: 1,
  },
  messageWrapper: {
    flex: 1,
    paddingBottom: scaleHeight(15),
  },
});
