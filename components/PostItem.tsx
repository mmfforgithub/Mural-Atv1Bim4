// Componente para exibir cada post (TypeScript)
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

type Post = {
  id: string;
  imagemUrl: string;
  legenda: string;
  dataCriacao?: any;
};

type Props = {
  post: Post;
};

const PostItem: React.FC<Props> = ({ post }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: post.imagemUrl }} style={styles.image} />
      <Text style={styles.caption}>{post.legenda}</Text>
      {/* Adicione mais campos se quiser, como data */}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginVertical: 8,
    padding: 12,
    alignItems: 'center',
    elevation: 2,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 8,
    marginBottom: 8,
  },
  caption: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

export default PostItem;
