import React, { useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  Image, 
  TouchableOpacity, 
  StyleSheet 
} from "react-native";

export default function App() {
  const [nome, setNome] = useState("Wériklis");
  const [descricao, setDescricao] = useState("Pedagogo| Estudante de Análise e Desenvolvimento de sistemas");
  const [editando, setEditando] = useState(false);
  const [novoNome, setNovoNome] = useState(nome);
  const [novaDescricao, setNovaDescricao] = useState(descricao);
  const [email, setEmail] = useState("digite novo email")
  const [novoEmail, setNovoEmail] = useState(email);
  const [telefone, setTelefone] = useState("000000-0000")
  const [novoTelefone, setNovoTelefone] =useState(telefone)

  const salvarPerfil = () => {
    setNome(novoNome);
    setDescricao(novaDescricao);
    setEmail(novoEmail);
    setTelefone(novoTelefone);
    setEditando(false);
  };

  return (
    <View style={styles.container}>
      {!editando ? (
        <>
          <Image 
            source={require("./assets/weriklis.jpg")} 
            style={styles.avatar} 
          />
          <Text style={styles.nome}>{nome}</Text>
          <Text style={styles.descricao}>{descricao}</Text>
          

          <TouchableOpacity style={styles.botao} onPress={() => setEditando(true)}>
            <Text style={styles.botaoTexto}>Mudar seu perfil</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.form}>
          <TextInput 
            style={styles.input}
            value={novoNome}
            onChangeText={setNovoNome}
            placeholder="Digite o nome"
          />
          <TextInput 
            style={[styles.input, styles.multiline]}
            value={novaDescricao}
            onChangeText={setNovaDescricao}
            placeholder="Digite a descrição"
            multiline
          />

          <TextInput
            style={styles.input}
            value={novoEmail}
            onChangeText={setNovoEmail}
            placeholder="Digite o Email"
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            value={novoTelefone}
            onChangeText={setNovoTelefone}
            placeholder="Digite novo telefone"
            keyboardType="phone-pad"
          
          />

          <TouchableOpacity style={styles.botao} onPress={salvarPerfil}>
            <Text style={styles.botaoTexto}>Salvar</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f7efefff",
    padding: 20,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  nome: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  descricao: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  botao: {
    backgroundColor: "#f09936ff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  botaoTexto: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  form: {
    width: "100%",
    alignItems: "center",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    backgroundColor: "#f7f3f3ff",
  },
  multiline: {
    height: 80,
    textAlignVertical: "top",
  },
});

