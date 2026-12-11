import React, { useState } from 'react';
import {
  Alert,
  Animated,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormBanner from '../components/FormBanner';
import {
  BellIcon,
  CalendarIcon,
  ChartIcon,
  CheckCircleIcon,
  LogOutIcon,
  ShieldIcon,
} from '../components/Icons';
import PrimaryButton from '../components/PrimaryButton';
import { APP_CONFIG } from '../config/app';
import { useAuth } from '../context/AuthContext';
import { useEntranceAnimation } from '../hooks/useEntranceAnimation';
import {
  colors,
  MAX_CONTENT_WIDTH,
  radius,
  shadows,
  spacing,
  typography,
} from '../theme';

function greeting(date = new Date()): string {
  const h = date.getHours();
  if (h < 12) {
    return 'Good morning';
  }
  if (h < 18) {
    return 'Good afternoon';
  }
  return 'Good evening';
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(p => p[0]?.toUpperCase())
    .join('');
}

// Sample content so the dashboard feels real during the demo (static data).
const STATS = [
  {
    label: 'Projects',
    value: '12',
    Icon: ChartIcon,
    tint: colors.primary,
    bg: colors.primarySoft,
  },
  {
    label: 'Due this week',
    value: '4',
    Icon: CalendarIcon,
    tint: '#0369A1',
    bg: '#E0F2FE',
  },
  {
    label: 'Completed',
    value: '87%',
    Icon: CheckCircleIcon,
    tint: colors.success,
    bg: colors.successSoft,
  },
  {
    label: 'Alerts',
    value: '2',
    Icon: BellIcon,
    tint: colors.warning,
    bg: colors.warningSoft,
  },
];

const ACTIVITY = [
  { title: 'Signed in securely', meta: 'Just now · This device' },
  { title: 'Quarterly report shared with you', meta: 'Sample item · 2h ago' },
  { title: 'Design review moved to Friday', meta: 'Sample item · Yesterday' },
];

export default function DashboardScreen() {
  const { session, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const anims = useEntranceAnimation(4);

  if (!session) {
    return null;
  }
  const { user } = session;
  const firstName = user.name.split(' ')[0];
  const signedIn = new Date(session.signedInAt);

  const confirmLogout = () => {
    Alert.alert('Sign out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: async () => {
          setSigningOut(true);
          await signOut();
        },
      },
    ]);
  };

  return (
    <View style={styles.root} testID="dashboard">
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.flex} edges={['top', 'left', 'right']}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <Animated.View style={[styles.header, anims[0]]}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initials(user.name)}</Text>
              </View>
              <View style={styles.flex}>
                <Text style={styles.greet}>{greeting()},</Text>
                <Text
                  style={styles.name}
                  numberOfLines={1}
                  testID="dashboard-name"
                >
                  {firstName} 👋
                </Text>
              </View>
              <Pressable
                testID="header-logout"
                onPress={confirmLogout}
                hitSlop={10}
                style={({ pressed }) => [
                  styles.iconBtn,
                  pressed && styles.pressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Sign out"
              >
                <LogOutIcon size={20} color={colors.text} strokeWidth={2} />
              </Pressable>
            </Animated.View>

            {APP_CONFIG.demoMode ? (
              <Animated.View style={anims[0]}>
                <FormBanner
                  tone="info"
                  message="You're signed in with mock authentication (demo mode). Data shown is sample content."
                />
              </Animated.View>
            ) : null}

            <Animated.View style={[styles.hero, anims[1]]}>
              <View style={styles.heroBadge}>
                <ShieldIcon size={16} color="#fff" strokeWidth={2} />
                <Text style={styles.heroBadgeText}>Session active</Text>
              </View>
              <Text style={styles.heroTitle}>You're all set.</Text>
              <Text style={styles.heroText}>Signed in as {user.email}</Text>
              <View style={styles.heroMetaRow}>
                <View style={styles.heroMeta}>
                  <Text style={styles.heroMetaLabel}>Signed in</Text>
                  <Text style={styles.heroMetaValue}>
                    {signedIn.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Text>
                </View>
                <View style={styles.heroMeta}>
                  <Text style={styles.heroMetaLabel}>Remember me</Text>
                  <Text style={styles.heroMetaValue}>
                    {session.remembered
                      ? 'On · this device'
                      : 'Off · this session'}
                  </Text>
                </View>
              </View>
            </Animated.View>

            <Animated.View style={anims[2]}>
              <Text style={styles.section}>Overview</Text>
              <View style={styles.grid}>
                {STATS.map(({ label, value, Icon, tint, bg }) => (
                  <View key={label} style={styles.stat}>
                    <View style={styles.statCard}>
                      <View style={[styles.statIcon, { backgroundColor: bg }]}>
                        <Icon size={18} color={tint} strokeWidth={2} />
                      </View>
                      <Text style={styles.statValue}>{value}</Text>
                      <Text style={styles.statLabel}>{label}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </Animated.View>

            <Animated.View style={anims[3]}>
              <Text style={styles.section}>Recent activity</Text>
              <View style={styles.list}>
                {ACTIVITY.map((item, i) => (
                  <View
                    key={item.title}
                    style={[
                      styles.listItem,
                      i < ACTIVITY.length - 1 && styles.listDivider,
                    ]}
                  >
                    <View style={styles.listDot} />
                    <View style={styles.flex}>
                      <Text style={styles.listTitle}>{item.title}</Text>
                      <Text style={styles.listMeta}>{item.meta}</Text>
                    </View>
                  </View>
                ))}
              </View>

              <PrimaryButton
                testID="logout-button"
                variant="danger"
                title="Sign Out"
                loadingTitle="Signing out…"
                loading={signingOut}
                icon={
                  <LogOutIcon size={18} color={colors.error} strokeWidth={2} />
                }
                onPress={confirmLogout}
                style={styles.logout}
              />
            </Animated.View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scroll: { padding: spacing.xl, paddingBottom: spacing.xxxl + 16 },
  content: {
    width: '100%',
    maxWidth: MAX_CONTENT_WIDTH + 80,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    ...shadows.sm,
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 17 },
  greet: { ...typography.caption, fontSize: 13.5, color: colors.textSecondary },
  name: { ...typography.title, color: colors.text },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.sm + 2,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
  hero: {
    backgroundColor: colors.primaryDark,
    borderRadius: radius.xl,
    padding: spacing.xl,
    ...shadows.lg,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  heroBadgeText: { ...typography.label, fontSize: 12, color: '#fff' },
  heroTitle: { ...typography.title, color: '#fff', marginTop: spacing.md },
  heroText: { ...typography.body, color: '#C7D2FE', marginTop: 4 },
  heroMetaRow: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.14)',
  },
  heroMeta: { flex: 1 },
  heroMetaLabel: { ...typography.caption, color: '#A5B4FC' },
  heroMetaValue: { ...typography.label, color: '#fff', marginTop: 2 },
  section: {
    ...typography.label,
    fontSize: 15,
    color: colors.text,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6 },
  stat: {
    width: '50%',
    padding: 6,
  },
  statCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    ...shadows.sm,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  statValue: { ...typography.title, color: colors.text },
  statLabel: { ...typography.caption, color: colors.textSecondary },
  list: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  listDivider: { borderBottomWidth: 1, borderBottomColor: colors.border },
  listDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primaryLight,
    marginRight: spacing.sm,
  },
  listTitle: { ...typography.body, fontSize: 14.5, color: colors.text },
  listMeta: { ...typography.caption, color: colors.textMuted, marginTop: 2 },
  logout: { marginTop: spacing.xl },
});
