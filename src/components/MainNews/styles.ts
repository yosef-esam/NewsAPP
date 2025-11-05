import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    borderRadius: 15,
    overflow: 'hidden',
    marginVertical: 10,
    elevation: 5,
    maxWidth: 300,
    marginHorizontal: 20,
  },
  image: {
    height: 200,
    justifyContent: 'flex-end',
  },
  imageStyle: {
    borderRadius: 15,
  },
  overlay: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    padding: 10,

    marginBottom: 20,
    marginHorizontal: 21,
  },
  badge: {
    backgroundColor: 'red',
    alignSelf: 'flex-start',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 5,
  },
  badgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  title: {
    color: '#000',
    fontWeight: '600',
    fontSize: 14,
  },
  listConatiner: {
    marginTop: 20,
    alignItems: 'center',
  },
});

export default styles;
