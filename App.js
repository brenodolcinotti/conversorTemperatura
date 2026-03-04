import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';
import { useState } from 'react';

export default function App() {

  const [tempC, setTempC] = useState ('')
  const [resF, setResF] = useState ('')

  function conversaoTemp(){

  parseFloat(tempC.replace(',','.'))

  var conversao = (tempC*1.8)+32

  setResF(conversao.toFixed(1))
  }
  
  return (
    <View style={styles.container}>
      <Text>O Conversor de Temperatura (Real/Decimal)</Text>
      <Text>Digite a temperatura atual:</Text>
      <TextInput
      placeholder='Em Graus Celsius'
      value={tempC}
      onChangeText={setTempC}
      keyboardType='decimal-pad'
      />
      <Button
      color='#ff4444'
      onPress={conversaoTemp}
      title='Converter'
      />
      <Text>
      Valor convertido em Fahrenheit = {resF} °F
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
