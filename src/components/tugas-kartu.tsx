import { Pressable, Text, View } from 'react-native';
import { Colours } from '../constants/colours';

type Props = {
  nama: string;
  jam?: string;
  selesai: boolean;
  onToggle: () => void;
};

export default function TugasKartu({ nama, jam, selesai, onToggle }: Props) {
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
      <View>
        <Text style={{ fontFamily: 'Fredoka-Medium', color: Colours.textinbutton }}>{nama}</Text>
        {jam && (
          <Text style={{ fontFamily: 'Fredoka-Light', color: Colours.textinbutton, fontSize: 12 }}>
            {jam}
          </Text>
        )}
      </View>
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