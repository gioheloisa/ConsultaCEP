import React, { useState } from 'react';
import { View, Text, TextInput, Button, ActivityIndicator, StyleSheet } from 'react-native';

export default function CepConsulta() {
  const [cep, setCep] = useState('');
  const [dadosCep, setDadosCep] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Função para limpar os dados antes de uma nova consulta
  const limparConsulta = () => {
    setCep('');           // Limpar o campo de entrada
    setDadosCep(null);     // Limpar os resultados da consulta
    setError(null);        // Limpar qualquer erro
    setLoading(false);     // Parar o indicador de carregamento
  };

  const consultarCep = async () => {
    // Limpar dados antes de uma nova consulta
    limparConsulta();

    // Verificar se o CEP foi informado e tem 8 dígitos
    if (!cep || cep.length !== 8 || !/^\d{8}$/.test(cep)) {
      setError('Por favor, informe um CEP válido (8 dígitos)');
      return;
    }

    setLoading(true);

    try {
      // Usando a API ViaCEP
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

      if (!response.ok) {
        throw new Error('Erro ao acessar a API. Verifique o CEP ou tente novamente.');
      }

      const data = await response.json();

      // Verifica se o CEP retornado pela API é inválido
      if (data.erro) {
        setError('CEP não encontrado');
        return;
      }

      setDadosCep(data);
    } catch (err) {
      console.error('Erro ao consultar CEP:', err);
      setError('Não foi possível consultar o CEP. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Consulta de CEP</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite o CEP"
        value={cep}
        onChangeText={setCep}
        keyboardType="numeric"
        maxLength={8} // Limite de 8 dígitos
      />
      <View style={styles.buttonContainer}>
        <Button title="Consultar" onPress={consultarCep} />
      </View>

      {loading && <ActivityIndicator size="large" color="#0000ff" style={styles.loading} />}

      {error && <Text style={styles.errorText}>{error}</Text>}

      {dadosCep && (
        <View style={styles.result}>
          <Text>CEP: {dadosCep.cep}</Text>
          <Text>Logradouro: {dadosCep.logradouro}</Text>
          <Text>Bairro: {dadosCep.bairro}</Text>
          <Text>Cidade: {dadosCep.localidade}</Text>
          <Text>Estado: {dadosCep.uf}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  input: {
    width: 320,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 10,
    borderRadius: 4,
    textAlign: 'center',
    fontSize: 16,
  },
  buttonContainer: {
    width: 320,
    alignSelf: 'center',
    marginBottom: 10,
  },
  loading: {
    marginTop: 20,
  },
  errorText: {
    color: 'red',
    marginTop: 20,
    textAlign: 'center',
  },
  result: {
    marginTop: 30,
    alignItems: 'center',
  },
});
