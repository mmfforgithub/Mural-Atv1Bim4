// Tela do mural (Feed) - exibe posts em tempo real (TypeScript)
import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, onSnapshot, query, orderBy, DocumentData } from 'firebase/firestore';
import PostItem from '../components/PostItem';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

type FeedScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Mural'>;

type Props = {
  navigation: FeedScreenNavigationProp;
};

type Post = {
  id: string;
  imagemUrl: string;
  legenda: string;
  dataCriacao?: any;
};

const FeedScreen: React.FC<Props> = ({ navigation }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('dataCriacao', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list: Post[] = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as DocumentData }));
      setPosts(list);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" color="#333" />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <PostItem post={item} />}
        ListEmptyComponent={<Text>Nenhum post ainda.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 8,
  },
});

export default FeedScreen;
