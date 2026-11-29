import { Image, Text, View } from 'react-native';
import { Colours } from '../../constants/colours';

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
      <Text style={{ fontFamily: 'Fredoka-Medium', color: Colours.textinbutton, marginTop: 4 }}>v.1.0</Text>

      <Text style={{ fontFamily: 'Fredoka-SemiBold', fontSize: 18, color: Colours.textinbutton, marginTop: 28 }}>
        About Us
      </Text>
      <Text style={{ fontFamily: 'Fredoka-Light', color: Colours.textinbutton }}>Just myself and VSCode</Text>

      <Text style={{ fontFamily: 'Fredoka-SemiBold', fontSize: 18, color: Colours.textinbutton, marginTop: 20 }}>
        Email
      </Text>
      <Text style={{ fontFamily: 'Fredoka-Light', color: Colours.textinbutton }}>piketkost@ducrunch.my.id</Text>
    </View>
  );
}