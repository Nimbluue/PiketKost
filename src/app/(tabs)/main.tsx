import { ScrollView, Text, View } from 'react-native';
import Banner from '../../components/banner';
import Kalender from '../../components/kalender';
import TugasKartu from '../../components/tugas-kartu';
import { Colours } from '../../constants/colours';
import { jatuhHariIni } from '../../data/tugas';
import { useTugas } from '../../data/tugas-context';

export default function Main() {
  const { tugas, sudahSelesai, toggleSelesai } = useTugas();

  const piketHariIni = tugas
    .filter(t => jatuhHariIni(t))
    .sort((a, b) => a.jam.localeCompare(b.jam));

  return (
    <View style={{ flex: 1, backgroundColor: Colours.background }}>
      <Banner />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 140 }}>
        <Text
          style={{
            fontFamily: 'Fredoka-Medium',
            fontSize: 32,
            textAlign: 'center',
            color: Colours.ftitle,
            marginBottom: 10,
          }}>
          Kalender Piket
        </Text>

        <Kalender />

        <Text
          style={{
            fontFamily: 'Fredoka-Medium',
            fontSize: 28,
            color: Colours.ftitle,
            marginTop: 16,
            marginBottom: 8,
          }}>
          Piket Hari Ini :
        </Text>

        {piketHariIni.length === 0 && (
          <Text style={{ fontFamily: 'Fredoka-Light', color: Colours.textinbutton }}>
            Tidak ada piket hari ini.
          </Text>
        )}

        {piketHariIni.map(t => (
          <TugasKartu
            key={t.id}
            nama={t.nama}
            jam={t.jam}
            selesai={sudahSelesai(t.id)}
            onToggle={() => toggleSelesai(t.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}