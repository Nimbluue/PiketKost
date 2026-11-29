import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { DATA_AWAL, kunciHari, Tugas } from './tugas';

type TugasBaru = Omit<Tugas, 'id'>;

type Konteks = {
  tugas: Tugas[];
  tambahTugas: (t: TugasBaru) => void;
  hapusTugas: (id: number) => void;
  sudahSelesai: (id: number) => boolean;
  toggleSelesai: (id: number) => void;
};

const TugasContext = createContext<Konteks | null>(null);

export function TugasProvider({ children }: { children: ReactNode }) {
  const [tugas, setTugas] = useState<Tugas[]>(DATA_AWAL);
  const [selesai, setSelesai] = useState<string[]>([]);
  const [siap, setSiap] = useState(false);

  // Baca data tersimpan saat app dibuka
  useEffect(() => {
    (async () => {
      try {
        const t = await AsyncStorage.getItem('tugas');
        const s = await AsyncStorage.getItem('selesai');
        if (t) setTugas(JSON.parse(t));
        if (s) setSelesai(JSON.parse(s));
      } catch (e) {
        console.log('gagal baca data', e);
      }
      setSiap(true);
    })();
  }, []);

  // Simpan setiap kali berubah (setelah pembacaan awal selesai)
  useEffect(() => {
    if (siap) AsyncStorage.setItem('tugas', JSON.stringify(tugas));
  }, [tugas, siap]);

  useEffect(() => {
    if (siap) AsyncStorage.setItem('selesai', JSON.stringify(selesai));
  }, [selesai, siap]);

  function tambahTugas(t: TugasBaru) {
    setTugas(lama => [...lama, { ...t, id: Date.now() }]);
  }

  function hapusTugas(id: number) {
    setTugas(lama => lama.filter(x => x.id !== id));
  }

  function sudahSelesai(id: number) {
    return selesai.includes(`${kunciHari()}:${id}`);
  }

  function toggleSelesai(id: number) {
    const kunci = `${kunciHari()}:${id}`;
    setSelesai(lama =>
      lama.includes(kunci) ? lama.filter(x => x !== kunci) : [...lama, kunci]
    );
  }

  return (
    <TugasContext.Provider
      value={{ tugas, tambahTugas, hapusTugas, sudahSelesai, toggleSelesai }}>
      {children}
    </TugasContext.Provider>
  );
}

export function useTugas() {
  const ctx = useContext(TugasContext);
  if (!ctx) throw new Error('useTugas harus dipakai di dalam TugasProvider');
  return ctx;
}