  import { StyleSheet, Text, View } from 'react-native';
  import React from 'react';

  const ChatMessage = () => {
    return (
      <View style={styles.container}>
        <Text>ChatMessage</Text>
      </View>
    );
  };

  export default ChatMessage;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
  });
