import { router } from 'expo-router';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import Banner from '../../components/banner';
import CatatanKartu from '../../components/catatan-kartu';
import { Colours } from '../../constants/colours';
import { jadwalKeBaris } from '../../data/tugas';
import { useTugas } from '../../data/tugas-context';

export default function Task() {
  const { tugas, hapusTugas } = useTugas();

  function konfirmasiHapus(id: number, nama: string) {
    Alert.alert('Hapus tugas', `Hapus "${nama}"?`, [
      { text: 'Batal', style: 'cancel' },
      { text: 'Hapus', style: 'destructive', onPress: () => hapusTugas(id) },
    ]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colours.background }}>
      <Banner />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 160 }}>
        <Text
          style={{
            fontFamily: 'Fredoka-Medium',
            fontSize: 22,
            textAlign: 'center',
            color: Colours.textinbutton,
            marginBottom: 14,
          }}>
          Task Added
        </Text>

        {tugas.map(t => (
          <CatatanKartu
            key={t.id}
            nama={t.nama}
            baris={jadwalKeBaris(t)}
            onLongPress={() => konfirmasiHapus(t.id, t.nama)}
          />
        ))}
      </ScrollView>

      <Pressable
        onPress={() => router.push('/tambah')}
        style={{
          position: 'absolute',
          right: 20,
          bottom: 100,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: Colours.buttontext,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text style={{ color: Colours.buttontext, fontSize: 32, lineHeight: 36 }}>+</Text>
      </Pressable>
    </View>
  );
}