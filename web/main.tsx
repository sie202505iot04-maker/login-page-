import React from 'react';
import { AppRegistry, View } from 'react-native';
import App from '../App';
import AlertHost from './AlertHost';

function Root() {
  return (
    <View style={{ flex: 1 }}>
      <App />
      <AlertHost />
    </View>
  );
}
AppRegistry.registerComponent('LoginApp', () => Root);
AppRegistry.runApplication('LoginApp', { rootTag: document.getElementById('root') });
