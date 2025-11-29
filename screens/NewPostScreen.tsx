// Tela para criar novo post (TypeScript)
import React, { useState } from 'react';
import { View, TextInput, Button, Image, Text, ActivityIndicator, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { storage, db } from '../firebaseConfig';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

type NewPostScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Novo Post'>;

type Props = {
  navigation: NewPostScreenNavigationProp;
};

const NewPostScreen: React.FC<Props> = ({ navigation }) => {
  const [image, setImage] = useState<string | null>(null);
  const [caption, setCaption] = useState<string>('');
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // Seleciona imagem da galeria
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.cancelled && result.uri) {
      setImage(result.uri);
    }
  };

  // Faz upload da imagem e cria post
  const handlePost = async () => {
    setIsUploading(true);
    try {
      if (!image) return;
      const response = await fetch(image);
      const blob = await response.blob();
      const filename = `${Date.now()}.jpg`;
      const storageRef = ref(storage, `atividade01/${filename}`);
      await uploadBytes(storageRef, blob);
      const url = await getDownloadURL(storageRef);
      await addDoc(collection(db, 'posts'), {
        imagemUrl: url,
        legenda: caption,
        dataCriacao: serverTimestamp(),
      });
      setImage(null);
      setCaption('');
      navigation.goBack();
    } catch (error: any) {
      alert('Erro ao postar: ' + error.message);
    }
    setIsUploading(false);
  };

  return (
    <View style={styles.container}>
      <Button title="Escolher Imagem" onPress={pickImage} />
      {image && <Image source={{ uri: image }} style={styles.image} />}
      <TextInput
        style={styles.input}
        placeholder="Digite uma legenda..."
        value={caption}
        onChangeText={setCaption}
      />
      {isUploading ? (
        <ActivityIndicator size="large" color="#333" />
      ) : (
        <Button
          title="Postar"
          onPress={handlePost}
          disabled={!image || !caption}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    marginVertical: 12,
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 12,
    borderRadius: 8,
  },
});

export default NewPostScreen;
