import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFF8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    flex: 0,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 8,
    margin: 8
  },
  text: {
    textAlign: 'center',
    alignItems: 'center',
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 4,
    backgroundColor: 'white',
    padding: 8,
    fontSize: 22,
  },
  crossed: {
    fontSize: 22,
    textAlign: 'center',
    textDecorationLine: 'line-through',
    textDecorationColor: 'black',
    borderColor: 'black',
    padding: 8,
    color: 'grey',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    textAlign: 'center',
    borderRadius: 5,
    padding: 16,
    marginBottom: 12,
  }
});

export default styles