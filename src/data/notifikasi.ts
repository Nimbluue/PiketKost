import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Tugas } from './tugas';

const CHANNEL = 'piket';

// Notifikasi tetap tampil walau app sedang dibuka
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Android butuh "channel", dan semua OS butuh izin pengguna
export async function siapkanNotifikasi(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: 'Pengingat Piket',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const sekarang = await Notifications.getPermissionsAsync();
  if (sekarang.granted) return true;
  const hasil = await Notifications.requestPermissionsAsync();
  return hasil.granted;
}

// Mengubah satu tugas menjadi satu atau beberapa jadwal
function buatTrigger(t: Tugas): Notifications.NotificationTriggerInput[] {
  const [hour, minute] = t.jam.split(':').map(Number);
  const dasar = { hour, minute, channelId: CHANNEL };

  if (t.jenis === 'harian') {
    return [{ type: Notifications.SchedulableTriggerInputTypes.DAILY, ...dasar }];
  }
  if (t.jenis === 'mingguan') {
    // getDay(): 0 = Minggu. Notifikasi: 1 = Minggu. Jadi ditambah 1.
    return (t.hari ?? []).map(h => ({
      type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
      weekday: h + 1,
      ...dasar,
    }));
  }
  return [
    {
      type: Notifications.SchedulableTriggerInputTypes.MONTHLY,
      day: t.tanggal ?? 1,
      ...dasar,
    },
  ];
}

// Hapus semua jadwal lama, lalu buat ulang dari daftar tugas terbaru
export async function jadwalkanSemua(daftar: Tugas[]) {
  await Notifications.cancelAllScheduledNotificationsAsync();

  for (const t of daftar) {
    for (const trigger of buatTrigger(t)) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Waktunya piket!',
          body: `${t.nama} (${t.jam})`,
        },
        trigger,
      });
    }
  }
}