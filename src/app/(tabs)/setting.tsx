import { Image, Text, View } from 'react-native';
import { Colours } from '../../constants/colours';
import Constants from 'expo-constants';

export default function Setting() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colours.background,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}>
      <Image
        source={require('../../../assets/images/LOGO-PIKETKOST.png')}
        style={{ width: 200, height: 200 }}
        resizeMode="contain"
      />
      <Text style={{ fontFamily: 'Fredoka-Medium', color: Colours.ftitle, marginTop: 4 }}>v.{Constants.expoConfig?.version}</Text>

      <Text style={{ fontFamily: 'Fredoka-SemiBold', fontSize: 18, color: Colours.ftitle, marginTop: 28 }}>
        About Us
      </Text>
      <Text style={{ fontFamily: 'Fredoka-Light', color: Colours.ftitle }}>Just myself and VSCode</Text>

      <Text style={{ fontFamily: 'Fredoka-SemiBold', fontSize: 18, color: Colours.ftitle, marginTop: 20 }}>
        Email
      </Text>
      <Text style={{ fontFamily: 'Fredoka-Light', color: Colours.ftitle }}>piketkost@ducrunch.my.id</Text>
    </View>
  );
}