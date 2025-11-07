import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 50,
    paddingLeft: 10,
    paddingRight: 10,
    marginTop: 5,
    marginBottom: 5,
    borderRadius: 10,
    alignItems: 'center',
    alignContent: 'center',
    flexDirection: 'row',
    backgroundColor: 'white',
  },
  textDefault: {
    flex: 1,
    marginLeft: 20,
    fontSize: 20,
    color: 'black',
  },
  textCompleted: {
    flex: 1,
    marginLeft: 20,
    fontSize: 20,
    color: 'gray',
    opacity: 0.5,
    textDecorationLine: 'line-through',
  },
});

export default styles;
