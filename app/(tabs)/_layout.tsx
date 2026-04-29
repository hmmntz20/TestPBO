import { View, Text, TouchableOpacity } from 'react-native';
import { Tabs, useRouter, usePathname } from 'expo-router';

function MyCustomTabBar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View className="absolute bottom-5 left-5 right-5 bg-white rounded-3xl h-16 flex-row justify-around items-center shadow-lg border border-gray-100">
      
      <TouchableOpacity 
        onPress={() => router.push('/')} 
        className="items-center"
      >
         <Text className="text-2xl mb-1">🏠</Text>
         <Text className={`text-xs font-bold ${pathname === '/' ? 'text-[#800000]' : 'text-gray-400'}`}>
            Home
         </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        onPress={() => router.push('/explore')} 
        className="items-center"
      >
         <Text className="text-2xl mb-1">🗺️</Text>
         <Text className={`text-xs font-bold ${pathname === '/explore' ? 'text-[#800000]' : 'text-gray-400'}`}>
            Peta
         </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        className="items-center opacity-50"
      >
         <Text className="text-2xl mb-1">⚙️</Text>
         <Text className="text-gray-400 text-xs font-bold">Setting</Text>
      </TouchableOpacity>

    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs 
       tabBar={() => <MyCustomTabBar />} 
       screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="explore" />
    </Tabs>
  );
}