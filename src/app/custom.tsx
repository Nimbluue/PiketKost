import { router } from 'expo-router';
import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import LayarForm from '../components/layar-form';
import Tombol from '../components/tombol';
import { Colours } from '../constants/colours';

export default function Custom() {
  const [nama, setNama] = useState('');
  const siap = nama.trim().length > 0;

  return (
    <LayarForm judul="Custom">
      <Text style={{ fontFamily: 'Fredoka-Medium', color: Colours.ftitle, marginBottom: 6 }}>Nama</Text>
      <TextInput
        value={nama}
        onChangeText={setNama}
        placeholder="Contoh: Lipat Baju"
        placeholderTextColor="#999"
        style={{
          backgroundColor: Colours.inputbox,
          borderRadius: 10,
          padding: 12,
          fontFamily: 'Fredoka-Light',
          color: Colours.ftitle,
          marginBottom: 18,
        }}
      />

      <Text style={{ fontFamily: 'Fredoka-Medium', color: Colours.ftitle, marginBottom: 6 }}>
        Icon (opsional)
      </Text>
      <View
        style={{
          backgroundColor: Colours.inputbox,
          borderRadius: 10,
          padding: 12,
          marginBottom: 24,
          opacity: 0.6,
        }}>
        <Text style={{ fontFamily: 'Fredoka-Light', color: Colours.ftitle }}>
          Unggah ikon (segera hadir)
        </Text>
      </View>

      <Tombol
        label="Selesai"
        aktif={siap}
        onPress={() => {
          if (siap) router.push({ pathname: '/ingatan', params: { nama: nama.trim() } });
        }}
      />
    </LayarForm>
  );
}