import { Platform } from 'react-native';
import Constants, { ExecutionEnvironment } from 'expo-constants';

/**
 * O mapa nativo pode ser usado?
 * - iOS: sim (Apple Maps, sem chave).
 * - Android no Expo Go: sim (o Expo Go já traz uma chave do Google Maps).
 * - Android no APK: só se houver chave do Google Maps em app.json
 *   (android.config.googleMaps.apiKey). Sem chave o Google Maps fecha o app,
 *   então usamos o mapa simplificado (o mesmo da versão web).
 */
export const hasNativeMaps =
  Platform.OS === 'ios' ||
  (Platform.OS === 'android' &&
    (Constants.executionEnvironment === ExecutionEnvironment.StoreClient ||
      !!Constants.expoConfig?.android?.config?.googleMaps?.apiKey));
