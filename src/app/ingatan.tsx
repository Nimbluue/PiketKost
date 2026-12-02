import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Text, TextInput } from 'react-native';
import LayarForm from '../components/layar-form';
import Tombol from '../components/tombol';
import { Colours } from '../constants/colours';
import { Jenis } from '../data/tugas';
import { useTugas } from '../data/tugas-context';

const PILIHAN: { jenis: Jenis; label: string }[] = [
  { jenis: 'harian', label: 'Setiap Hari' },
  { jenis: 'mingguan', label: 'Setiap Minggu' },
  { jenis: 'bulanan', label: 'Setiap Bulan' },
];
const HARI_SINGKAT = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

const gayaInput = {
  backgroundColor: Colours.inputbox,
  borderRadius: 10,
  padding: 12,
  fontFamily: 'Fredoka-Light',
  color: Colours.inpplace,
  textAlign: 'center' as const,
};

export default function Ingatan() {
  const { nama } = useLocalSearchParams<{ nama: string }>();
  const { tambahTugas } = useTugas();

  const [jenis, setJenis] = useState<Jenis>('harian');
  const [hari, setHari] = useState<number[]>([]);
  const [tanggal, setTanggal] = useState('');
  const [jam, setJam] = useState('');
  const [menit, setMenit] = useState('');

  function toggleHari(h: number) {
    setHari(lama => (lama.includes(h) ? lama.filter(x => x !== h) : [...lama, h]));
  }

  function simpan() {
    const j = Number(jam);
    const m = Number(menit);
    if (jam === '' || menit === '' || j > 23 || m > 59) {
      return Alert.alert('Jam belum benar', 'Isi jam 0-23 dan menit 0-59.');
    }
    if (jenis === 'mingguan' && hari.length === 0) {
      return Alert.alert('Pilih hari', 'Pilih minimal satu hari.');
    }
    const tgl = Number(tanggal);
    if (jenis === 'bulanan' && (tanggal === '' || tgl < 1 || tgl > 31)) {
      return Alert.alert('Tanggal belum benar', 'Isi tanggal 1-31.');
    }

    tambahTugas({
      nama: nama ?? 'Tugas',
      jenis,
      hari: jenis === 'mingguan' ? [...hari].sort() : undefined,
      tanggal: jenis === 'bulanan' ? tgl : undefined,
      jam: `${String(j).padStart(2, '0')}:${String(m).padStart(2, '0')}`,
    });

    router.replace('/task');
  }

  return (
    <LayarForm judul="Diingatin Seberapa Sering?">
      <Text style={{ fontFamily: 'Fredoka-Light', color: Colours.ftitle, textAlign: 'center', marginBottom: 16, fontSize: 16 }}>
        {nama}
      </Text>

      {PILIHAN.map(p => (
        <Tombol
          key={p.jenis}
          label={p.label}
          aktif={jenis === p.jenis}
          onPress={() => setJenis(p.jenis)}
        />
      ))}

      {jenis === 'mingguan' && (
        <>
          <Text style={{ fontFamily: 'Fredoka-Medium', color: Colours.ftitle, marginVertical: 8, fontSize: 16 }}>
            Hari
          </Text>
          <Text style={{ flexDirection: 'row' }}>
            {HARI_SINGKAT.map((nm, i) => (
              <Text
                key={nm}
                onPress={() => toggleHari(i)}
                style={{
                  fontFamily: 'Fredoka-Medium',
                  color: hari.includes(i) ? Colours.ftitle : '#999',
                  fontSize: 18,
                }}>
                {nm}
                {'   '}
              </Text>
            ))}
          </Text>
        </>
      )}

      {jenis === 'bulanan' && (
        <>
          <Text style={{ fontFamily: 'Fredoka-Medium', color: Colours.ftitle, marginVertical: 8, fontSize: 16 }}>
            Tanggal
          </Text>
          <TextInput
            value={tanggal}
            onChangeText={setTanggal}
            keyboardType="number-pad"
            maxLength={2}
            placeholder="1 - 31"
            placeholderTextColor="#999"
            style={gayaInput}
          />
        </>
      )}

      <Text style={{ fontFamily: 'Fredoka-Medium', color: Colours.ftitle, marginVertical: 8, fontSize: 16 }}>
        Jam
      </Text>
      <TextInput
        value={jam}
        onChangeText={setJam}
        keyboardType="number-pad"
        maxLength={2}
        placeholder="Jam (0-23)"
        placeholderTextColor="#999"
        style={[gayaInput, { marginBottom: 8 }]}
      />
      <TextInput
        value={menit}
        onChangeText={setMenit}
        keyboardType="number-pad"
        maxLength={2}
        placeholder="Menit (0-59)"
        placeholderTextColor="#999"
        style={[gayaInput, { marginBottom: 24 }]}
      />

      <Tombol label="Selesai" onPress={simpan} />
    </LayarForm>
  );
}