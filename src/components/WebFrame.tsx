import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { colors } from '@/theme';

/**
 * Na versão web, mostra o app centralizado com largura de celular
 * (em telas grandes ele não fica esticado). No Android/iOS não faz nada.
 */
export function WebFrame({ children }: { children: ReactNode }) {
  if (Platform.OS !== 'web') return children;
  return (
    <View style={styles.page}>
      <View style={styles.phone}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', backgroundColor: colors.secondaryLight },
  phone: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    overflow: 'hidden',
    backgroundColor: colors.background,
    shadowColor: colors.secondary,
    shadowOpacity: 0.15,
    shadowRadius: 24,
  },
});
