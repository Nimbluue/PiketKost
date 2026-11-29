import { router } from 'expo-router';
import LayarForm from '../components/layar-form';
import Tombol from '../components/tombol';

const PRESET = ['Buang Sampah', 'Sapu', 'Pel', 'Cuci K. Mandi'];

export default function Tambah() {
  return (
    <LayarForm judul="Pilih Jenis Piket">
      {PRESET.map(nama => (
        <Tombol
          key={nama}
          label={nama}
          onPress={() => router.push({ pathname: '/ingatan', params: { nama } })}
        />
      ))}
      <Tombol label="Custom" onPress={() => router.push('/custom')} />
    </LayarForm>
  );
}