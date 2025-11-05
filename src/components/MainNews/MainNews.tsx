import { View, Text, ImageBackground, FlatList } from 'react-native';
import React from 'react';
import styles from './styles';

type NewsItem = {
  id: number;
  image: string;
  label: string;
  title: string;
};

const news: NewsItem[] = [
  {
    id: 1,
    image:
      'https://cdn.photoroom.com/v2/image-cache?path=gs://background-7ef44.appspot.com/backgrounds_v3/nice/34_nice.jpg',
    label: 'Deadline',
    title:
      'SAG-AFTRA Calls Strike Against Major Video Game Companies After Nearly 2 Years Of C...',
  },
  {
    id: 2,
    image:
      'https://cdn.photoroom.com/v2/image-cache?path=gs://background-7ef44.appspot.com/backgrounds_v3/nice/34_nice.jpg',
    label: 'Breaking',
    title:
      'Developers React to SAG-AFTRA Strike Affecting the Gaming Industry...',
  },
  {
    id: 3,
    image:
      'https://cdn.photoroom.com/v2/image-cache?path=gs://background-7ef44.appspot.com/backgrounds_v3/nice/34_nice.jpg',
    label: 'Update',
    title: 'Talks Resume Between SAG-AFTRA and Major Studios Amid Tensions...',
  },
];

function renderComponent({ item }: { item: NewsItem }) {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: item.image }}
        style={styles.image}
        imageStyle={styles.imageStyle}
      >
        <View style={styles.overlay}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.label}</Text>
          </View>
          <Text style={styles.title}>{item.title}</Text>
        </View>
      </ImageBackground>
    </View>
  );
}

// ✅ FlatList usage
export default function MainNews() {
  return (
    <FlatList
      data={news}
      renderItem={renderComponent}
      keyExtractor={item => item.id.toString()}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.listConatiner}
    />
  );
}
