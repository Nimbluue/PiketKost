import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Colours } from '../constants/colours';

const NAMA_HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

function buatTanggal(tahun: number, bulan: number) {
  const kosong = new Date(tahun, bulan, 1).getDay();
  const jumlahHari = new Date(tahun, bulan + 1, 0).getDate();
  return [
    ...Array(kosong).fill(null),
    ...Array.from({ length: jumlahHari }, (_, i) => i + 1),
  ];
}

export default function Kalender() {
  const sekarang = new Date();
  const hariIni = sekarang.getDate();

  const [tahun, setTahun] = useState(sekarang.getFullYear());
  const [bulan, setBulan] = useState(sekarang.getMonth());

  function pindahBulan(arah: number) {
    const baru = new Date(tahun, bulan + arah, 1);
    setTahun(baru.getFullYear());
    setBulan(baru.getMonth());
  }

  const tanggal = buatTanggal(tahun, bulan);
  const adalahBulanIni =
    tahun === sekarang.getFullYear() && bulan === sekarang.getMonth();

  return (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Pressable onPress={() => pindahBulan(-1)} style={{ padding: 12 }}>
          <Text>‹</Text>
        </Pressable>
        <Text style={{ fontFamily: 'Fredoka-Medium', textAlign: 'center' }}>
          {NAMA_BULAN[bulan]} {tahun}
        </Text>
        <Pressable onPress={() => pindahBulan(1)} style={{ padding: 12 }}>
          <Text>›</Text>
        </Pressable>
      </View>

      <View style={{ flexDirection: 'row' }}>
        {NAMA_HARI.map(nama => (
          <Text key={nama} style={{ width: '14.285%', textAlign: 'center', fontFamily: 'Fredoka-Light' }}>
            {nama}
          </Text>
        ))}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {tanggal.map((t, i) => (
          <View
            key={i}
            style={{
              width: '14.285%',
              aspectRatio: 0.9,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor:
                adalahBulanIni && t === hariIni ? Colours.hariIni : 'transparent',
              opacity: adalahBulanIni && t === hariIni ? 0.5 : 1,
            }}>
            <Text style={{fontFamily:'Fredoka-Light'}}>{t}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}