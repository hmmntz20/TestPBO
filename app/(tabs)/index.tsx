import { View, Text, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  return (
    <View className="h-screen bg-red-200">
      
      <View className="flex-row justify-between items-center bg-white px-6 pt-12 pb-4 shadow-sm z-10">
        <TouchableOpacity className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
          <Text className="text-lg">☰</Text>
        </TouchableOpacity>
        <Text className="text-xl font-bold text-[#800000]">Beranda</Text>
        <TouchableOpacity className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center">
          <Text className="text-lg">👤</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1 px-6 justify-center">
        <View className="w-full bg-white p-6 rounded-3xl shadow-lg">
          <Text className="text-3xl font-extrabold text-gray-800 mb-2 text-center">
            Telkom Route
          </Text>
          <Text className="text-gray-500 text-center mb-6">
            Pilih titik awal dan tujuanmu di kampus.
          </Text>
          <View className="gap-3 mb-6">
            <View className="flex-row items-center bg-gray-50 p-4 rounded-2xl border border-gray-100 gap-4">
              <Text className="text-2xl">📍</Text>
              <Text className="flex-1 text-gray-600 font-semibold">Gedung TULT (Titik Awal)</Text>
            </View>
            <View className="flex-row items-center bg-gray-50 p-4 rounded-2xl border border-gray-100 gap-4">
              <Text className="text-2xl">🎯</Text>
              <Text className="flex-1 text-gray-400">Pilih Tujuan (Misal: GKU)</Text>
            </View>
          </View>

          <View className="flex-row justify-around bg-red-50 p-4 rounded-2xl mb-8">
            <View className="items-center">
              <Text className="font-extrabold text-[#800000] text-xl">15</Text>
              <Text className="text-xs text-gray-500">Gedung</Text>
            </View>
            <View className="items-center">
              <Text className="font-extrabold text-[#800000] text-xl">5</Text>
              <Text className="text-xs text-gray-500">Kantin</Text>
            </View>
            <View className="items-center">
              <Text className="font-extrabold text-[#800000] text-xl">3</Text>
              <Text className="text-xs text-gray-500">Gerbang</Text>
            </View>
          </View>

          <TouchableOpacity className="bg-[#800000] px-8 py-4 rounded-full w-full items-center active:bg-red-900 shadow-md">
            <Text className="text-white font-bold text-lg tracking-wider">
              CARI RUTE
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}