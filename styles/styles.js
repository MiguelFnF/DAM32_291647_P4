import { StyleSheet } from 'react-native';


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEEBE7',
    alignItems: 'center'
  },
tittle:{
    color: '#440E03',
    fontSize: 16,
    fontWeight: 'blod',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textShadowColor: '#000',
    textShadow0ffset: {width: 2, height: 2},
    paddingBottom: 15,
  },
box:{
    backgroundColor: '#F87C63',
    width: '100%',
    height: 100,
    justifyContent: 'flex-end'
  },
boxImage:{
    backgroundColor: '#FAA18F',
    width: '100%',
    height: '80%',
    justifyContent: 'center',
    alignItems: 'center',
  },
boxName:{
    backgroundColor: '#B03100',
    width: '100%',
    height: '80%',
    justifyContent: 'felx-end',
    alignItems: 'center',
  },
textoClaro:{
    color: "#FEEBE7",
    fontSize: 20,
  },
});

export default styles;