import { Pressable, Text } from 'react-native';
import { Colours } from '../constants/colours';

type Props = { label: string; onPress: () => void; aktif?: boolean };

export default function Tombol({ label, onPress, aktif = true }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: aktif ? Colours.buttontext : Colours.buttontext,
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: 'center',
        marginBottom: 10,
      }}>
      <Text
        style={{
          fontFamily: 'Fredoka-Medium',
          color: aktif ? Colours.textinbutton : Colours.textinbutton,
        }}>
        {label}
      </Text>
    </Pressable>
  );
}