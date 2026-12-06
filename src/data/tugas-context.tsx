import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { jadwalkanSemua, siapkanNotifikasi } from './notifikasi';
import { DATA_AWAL, kunciHari, Tugas } from './tugas';

type TugasBaru = Omit<Tugas, 'id'>;

type Konteks = {
  tugas: Tugas[];
  tambahTugas: (t: TugasBaru) => void;
  ubahTugas: (id: number, data: TugasBaru) => void;
  hapusTugas: (id: number) => void;
  sudahSelesai: (id: number) => boolean;
  toggleSelesai: (id: number) => void;
};

const TugasContext = createContext<Konteks | null>(null);

export function TugasProvider({ children }: { children: ReactNode }) {
  const [tugas, setTugas] = useState<Tugas[]>(DATA_AWAL);
  const [selesai, setSelesai] = useState<string[]>([]);
  const [siap, setSiap] = useState(false);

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

  useEffect(() => {
    if (siap) AsyncStorage.setItem('tugas', JSON.stringify(tugas));
  }, [tugas, siap]);

  useEffect(() => {
    if (siap) AsyncStorage.setItem('selesai', JSON.stringify(selesai));
  }, [selesai, siap]);

  // Jadwalkan ulang notifikasi setiap daftar tugas berubah
  useEffect(() => {
    if (!siap) return;
    (async () => {
      try {
        const diizinkan = await siapkanNotifikasi();
        if (diizinkan) await jadwalkanSemua(tugas);
      } catch (e) {
        console.log('gagal jadwalkan notifikasi', e);
      }
    })();
  }, [tugas, siap]);

  function tambahTugas(t: TugasBaru) {
    setTugas(lama => [...lama, { ...t, id: Date.now() }]);
  }

  function ubahTugas(id: number, data: TugasBaru) {
    setTugas(lama => lama.map(t => (t.id === id ? { ...data, id } : t)));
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

  if (!siap) return null;
  
  return (
    <TugasContext.Provider
      value={{ tugas, tambahTugas, ubahTugas, hapusTugas, sudahSelesai, toggleSelesai }}>
      {children}
    </TugasContext.Provider>
  );
}

export function useTugas() {
  const ctx = useContext(TugasContext);
  if (!ctx) throw new Error('useTugas harus dipakai di dalam TugasProvider');
  return ctx;
}