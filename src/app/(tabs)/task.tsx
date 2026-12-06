import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import Banner from '../../components/banner';
import CatatanKartu from '../../components/catatan-kartu';
import { Colours } from '../../constants/colours';
import { jadwalKeBaris } from '../../data/tugas';
import { useTugas } from '../../data/tugas-context';

export default function Task() {
  const { tugas, hapusTugas } = useTugas();

  function tampilkanPilihan(id: number, nama: string) {
    Alert.alert(nama, 'Mau diapakan tugas ini?', [
      {
        text: 'Edit',
        onPress: () => router.push({ pathname: '/ingatan', params: { id: String(id) } }),
      },
      { text: 'Hapus', style: 'destructive', onPress: () => hapusTugas(id) },
      { text: 'Batal', style: 'cancel' },
    ]);
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colours.background }}>
      <Banner />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 160 }}>
        <Text
          style={{
            fontFamily: 'Fredoka-Medium',
            fontSize: 32,
            textAlign: 'center',
            color: Colours.ftitle,
            marginBottom: 14,
          }}>
          Task Added
        </Text>

        {tugas.length === 0 && (
        <Text style={{ fontFamily: 'Fredoka-Light', color: Colours.loadtext, textAlign: 'center' }}>
          Belum ada tugas. Tekan + untuk menambah.
        </Text>
        )}

        {tugas.map(t => (
          <CatatanKartu
            key={t.id}
            nama={t.nama}
            baris={jadwalKeBaris(t)}
            onLongPress={() => tampilkanPilihan(t.id, t.nama)}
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
          backgroundColor: Colours.addtaskbutton,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text style={{ color: Colours.textinbutton, fontSize: 32, lineHeight: 36 }}>+</Text>
      </Pressable>
    </View>
  );
}