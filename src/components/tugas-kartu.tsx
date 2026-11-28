import { View, Text, Pressable } from 'react-native';
import { Colours } from '../constants/colours';

type Props = {
  nama: string;
  selesai: boolean;
  onToggle: () => void;
};

export default function TugasKartu({ nama, selesai, onToggle }: Props) {
  return (
    <Pressable
      onPress={onToggle}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: Colours.buttontext,
        borderRadius: 12,
        padding: 16,
        marginBottom: 8,
      }}>

      <Text style={{ fontFamily: 'Fredoka-Medium', fontSize: 20,color: Colours.textinbutton }}>
        {nama}
      </Text>

      <View
        style={{
          width: 24,
          height: 24,
          borderRadius: 12,
          borderWidth: 1.5,
          borderColor: Colours.textinbutton,
          backgroundColor: selesai ? Colours.buttontext : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {selesai && <Text style={{ color: Colours.textinbutton }}>✓</Text>}
      </View>

    </Pressable>
  );
}