import { Tabs } from 'expo-router';
import { HomeIcon, StudyIcon, HamsterIcon, RankingIcon, SettingsIcon } from '../../src/components/TabIcons';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FF8C42',
        tabBarInactiveTintColor: '#bbb',
        tabBarShowLabel: true,
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700', marginTop: -2 },
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 0,
          height: 70,
          paddingBottom: 10,
          paddingTop: 6,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          elevation: 12,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: '홈',
          tabBarIcon: ({ color, focused }) => <HomeIcon color={color} focused={focused} size={26} />,
        }}
      />
      <Tabs.Screen
        name="study"
        options={{
          title: '학습',
          tabBarIcon: ({ color, focused }) => <StudyIcon color={color} focused={focused} size={26} />,
        }}
      />
      <Tabs.Screen
        name="hamster"
        options={{
          title: '햄스터',
          tabBarIcon: ({ color, focused }) => <HamsterIcon color={color} focused={focused} size={26} />,
        }}
      />
      <Tabs.Screen
        name="ranking"
        options={{
          title: '랭킹',
          tabBarIcon: ({ color, focused }) => <RankingIcon color={color} focused={focused} size={26} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: '설정',
          tabBarIcon: ({ color, focused }) => <SettingsIcon color={color} focused={focused} size={26} />,
        }}
      />
      <Tabs.Screen
        name="store"
        options={{ href: null }}
      />
    </Tabs>
  );
}
