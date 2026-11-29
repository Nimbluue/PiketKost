export type Jenis = 'harian' | 'mingguan' | 'bulanan';

export type Tugas = {
  id: number;
  nama: string;
  jenis: Jenis;
  hari?: number[];   // 0 = Minggu ... 6 = Sabtu
  tanggal?: number;  // 1 - 31
  jam: string;       // 'HH:MM'
};

export const NAMA_HARI_PANJANG = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

// Data contoh. Setelah semua jalan, ganti jadi [] kalau tidak mau data contoh.
export const DATA_AWAL: Tugas[] = [
  { id: 1, nama: 'Buang Sampah', jenis: 'mingguan', hari: [3, 0], jam: '17:00' },
  { id: 2, nama: 'Sapu', jenis: 'mingguan', hari: [2, 4, 6], jam: '17:00' },
  { id: 3, nama: 'Lipat Baju', jenis: 'harian', jam: '20:00' },
  { id: 4, nama: 'Cuci K. Mandi', jenis: 'bulanan', tanggal: 28, jam: '18:00' },
  { id: 5, nama: 'Pel', jenis: 'mingguan', hari: [6], jam: '18:00' },
];

// Mengubah data jadi baris teks untuk Task Added
export function jadwalKeBaris(t: Tugas): string[] {
  if (t.jenis === 'harian') return [t.jam];
  if (t.jenis === 'mingguan') {
    return (t.hari ?? []).map(h => `${NAMA_HARI_PANJANG[h]}, ${t.jam}`);
  }
  return [`${t.tanggal}, ${t.jam}`];
}

// Apakah tugas ini jatuh pada tanggal d?
export function jatuhHariIni(t: Tugas, d: Date = new Date()): boolean {
  if (t.jenis === 'harian') return true;
  if (t.jenis === 'mingguan') return (t.hari ?? []).includes(d.getDay());
  return t.tanggal === d.getDate();
}

// Kunci unik per hari, dipakai untuk menyimpan status centang
export function kunciHari(d: Date = new Date()): string {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}