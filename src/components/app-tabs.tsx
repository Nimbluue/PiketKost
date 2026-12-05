import { Tabs } from 'expo-router';
import TabBar from './tab-bar';

export default function AppTabs() {
  return (
    <Tabs
      tabBar={props => <TabBar {...props} />}
      screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="main" />
      <Tabs.Screen name="task" />
      <Tabs.Screen name="setting" />
    </Tabs>
  );
}