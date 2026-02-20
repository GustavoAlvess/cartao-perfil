import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ViewBase } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Octicons from '@expo/vector-icons/Octicons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Entypo from '@expo/vector-icons/Entypo';




export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
        <View style={styles.card}>
          <View style = { styles.personContainer}>
     <Image source= {{uri: "https://images.icon-icons.com/2859/PNG/512/avatar_face_man_boy_profile_smiley_happy_people_icon_181659.png"}} style={styles.logo2} />
     </View>
      <Text style={styles.textStyle}>Dev Junior </Text>
      <Text style={styles.textStyle2}>Full stack developer </Text>

      <View style={styles.cardIcons}>
      <AntDesign name="github" size={50} color="black" />
      <FontAwesome5 name="linkedin" size={50} color="black" />
      <Entypo name="mail" size={50} color="black" />
      </View>
      
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25222e',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  card: {
    width: 320,
    height: 350,
    marginTop: 30,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    boxShadow: '0 6px 8px rgba(0, 0, 0, 0.3)',
    borderColor: '#ffffff21',
    borderWidth: 0.1,

  },
   personContainer: {
    width: 150,
    height: 150,
    borderRadius: 100,
    backgroundColor: '#dddddd',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  cardIcons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: 290,
    marginTop: 20,
  },

  logo1: {
    width: 50,
    height: 50,
  },
  logo2: {
    width: 140,
    height: 140,
    borderRadius: 100,
  },
  textStyle: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  textStyle2: {
    fontSize: 18,
    color: '#555555',
    marginBottom: 10,
  },
});
