import { Pressable, Text, View } from 'react-native';
import { Colours } from '../constants/colours';

type Props = {
  nama: string;
  baris: string[];
  onLongPress?: () => void;
};

export default function CatatanKartu({ nama, baris, onLongPress }: Props) {
  return (
    <Pressable
      onLongPress={onLongPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colours.buttontext,
        borderRadius: 12,
        paddingVertical: 12,
        paddingHorizontal: 14,
        marginBottom: 10,
      }}>
      <View
        style={{
          width: 14,
          height: 14,
          borderRadius: 7,
          backgroundColor: Colours.textinbutton,
          marginRight: 12,
        }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: 'Fredoka-Medium', color: Colours.textinbutton, fontSize : 16 }}>{nama}</Text>
        {baris.map((b, i) => (
          <Text
            key={i}
            style={{ fontFamily: 'Fredoka-Light', color: Colours.textinbutton, fontSize: 12 }}>
            {b}
          </Text>
        ))}
      </View>
    </Pressable>
  )};
