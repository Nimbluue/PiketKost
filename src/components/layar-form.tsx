import { router } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colours } from '../constants/colours';

export default function LayarForm({ judul, children }: { judul: string; children: ReactNode }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: Colours.background, paddingTop: insets.top + 8 }}>
      <Pressable onPress={() => router.back()} style={{ padding: 16 }}>
        <Text style={{ fontFamily: 'Fredoka-Medium', color: Colours.textinbutton }}>‹ Kembali</Text>
      </Pressable>
      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: insets.bottom + 40 }}
        keyboardShouldPersistTaps="handled">
        <Text
          style={{
            fontFamily: 'Fredoka-SemiBold',
            fontSize: 22,
            textAlign: 'center',
            color: Colours.textinbutton,
            marginBottom: 20,
          }}>
          {judul}
        </Text>
        {children}
      </ScrollView>
    </View>
  );
}