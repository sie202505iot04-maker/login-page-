import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
// @ts-ignore shim-only export
import { __setAlertListener } from 'react-native';

type Btn = { text?: string; style?: string; onPress?: () => void };
export default function AlertHost() {
  const [a, setA] = useState<{ title: string; message?: string; buttons: Btn[] } | null>(null);
  useEffect(() => { __setAlertListener(setA); return () => __setAlertListener(null); }, []);
  if (!a) return null;
  return (
    <View style={s.backdrop}>
      <View style={s.box} accessibilityRole="alert">
        <Text style={s.title}>{a.title}</Text>
        {a.message ? <Text style={s.msg}>{a.message}</Text> : null}
        <View style={s.row}>
          {a.buttons.map((b, i) => (
            <Pressable key={i} style={s.btn} onPress={() => { setA(null); b.onPress?.(); }}>
              <Text style={[s.btnText, b.style === 'destructive' && s.destructive, b.style === 'cancel' && s.cancel]}>
                {(b.text ?? 'OK').toUpperCase()}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(15,23,42,0.45)', alignItems: 'center', justifyContent: 'center', padding: 28, zIndex: 100 },
  box: { backgroundColor: '#fff', borderRadius: 24, padding: 24, width: '100%', maxWidth: 340 },
  title: { fontSize: 19, fontWeight: '600', color: '#0F172A', marginBottom: 10 },
  msg: { fontSize: 14.5, lineHeight: 21, color: '#475569' },
  row: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 18, gap: 4 },
  btn: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: 8 },
  btnText: { fontSize: 14, fontWeight: '600', color: '#4338CA', letterSpacing: 0.4 },
  destructive: { color: '#DC2626' },
  cancel: { color: '#475569' },
});
