
import { Text,View, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open app.js to start working</Text>
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // single line
    flex: 1,
    backgroundColor: '#00751d' ,
    alignItems: 'center' ,
    justifyContent: 'center'
  },
  textStyle: {
    fontSize: 30,
  }
  /*multi
  line
  comment */
});