import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colours } from '../constants/colours';

type NamaIkon = keyof typeof Ionicons.glyphMap;

// Satu sumber untuk semua tab: nama rute, label, ikon, alamat
const DAFTAR_TAB: Record<string, { label: string; ikon: NamaIkon; alamat: '/main' | '/task' | '/setting' }> = {
  main: { label: 'Beranda', ikon: 'home-outline', alamat: '/main' },
  task: { label: 'Task', ikon: 'clipboard-outline', alamat: '/task' },
  setting: { label: 'Setting', ikon: 'settings-sharp', alamat: '/setting' },
};

type Props = {
  state: { index: number; routes: { key: string; name: string }[] };
};

export default function TabBar({ state }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        position: 'absolute',
        left: 20,
        right: 20,
        bottom: insets.bottom + 12,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: Colours.navBg,
        borderRadius: 30,
        paddingVertical: 8,
        paddingHorizontal: 10,
        elevation: 6,
        shadowColor: '#000',
        shadowOpacity: 0.15,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
      }}>
      {state.routes.map((rute, index) => {
        const tab = DAFTAR_TAB[rute.name];
        if (!tab) return null;
        const aktif = state.index === index;

        return (
          <Pressable
            key={rute.key}
            onPress={() => {
              if (!aktif) router.navigate(tab.alamat);
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: aktif ? Colours.navAktif : 'transparent',
              borderRadius: 22,
              paddingVertical: 8,
              paddingHorizontal: 14,
            }}>
            <Ionicons name={tab.ikon} size={22} color={Colours.navIkon} />
            {aktif && (
              <Text
                style={{
                  fontFamily: 'Fredoka-Medium',
                  color: Colours.navIkon,
                  fontSize: 12,
                  marginLeft: 6,
                }}>
                {tab.label}
              </Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}