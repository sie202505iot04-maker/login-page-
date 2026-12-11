// react-native-web plus an in-app Alert (browser alert/confirm are blocked in the artifact frame).
export * from 'react-native-web/dist/index.js';
type Btn = { text?: string; style?: 'default' | 'cancel' | 'destructive'; onPress?: () => void };
type Listener = (a: { title: string; message?: string; buttons: Btn[] } | null) => void;
let listener: Listener | null = null;
export const __setAlertListener = (l: Listener | null) => { listener = l; };
export const Alert = {
  alert(title: string, message?: string, buttons?: Btn[]) {
    listener?.({ title, message, buttons: buttons?.length ? buttons : [{ text: 'OK' }] });
  },
};
