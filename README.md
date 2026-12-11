# Sonydig — Login App (React Native CLI · TypeScript · Android)

A production-style authentication experience built with **React Native CLI 0.88.2** and **TypeScript** (no Expo). It includes a polished Login screen, Registration, Forgot Password, a Dashboard and Logout, with a native Android project that opens directly in Android Studio.

> ### ⚠️ Demo build: what is real and what is mocked
>
> | Feature | Status |
> |---|---|
> | UI, animations, validation, navigation, keyboard handling | ✅ Fully implemented |
> | Remember Me (session restore after app restart) | ✅ Implemented on-device (AsyncStorage) |
> | Sign in / Register / Forgot password | 🟡 **MOCK**: runs locally on the device, no server, no network calls |
> | Password reset email | 🟡 **MOCK**: no email is sent; the screen shows the success state only |
> | Sign in with Google | 🟡 **UI PLACEHOLDER**: shows an explanatory dialog; not connected to Google |
> | Dashboard figures and activity | 🟡 Sample content |
>
> The app shows a **DEMO MODE** badge on the login screen and a notice on the dashboard so nobody mistakes it for a live backend. Mock code lives in one file: `src/services/authService.ts`.

---

## 1. Demo credentials

| Name | Email | Password |
|---|---|---|
| Alex Morgan | `demo@sonydig.app` | `Demo@1234` |
| Client Reviewer | `client@sonydig.app` | `Review@2026` |

Tip: tap **Use** on the DEMO MODE card on the login screen to fill in the first account.
You can also create a new account on the **Create account** screen. It is stored on the device and can sign in immediately.

### Suggested client walkthrough

1. Tap **Sign In** with empty fields to see the validation messages.
2. Type `abc` as the email to see the email format error.
3. Enter `demo@sonydig.app` with a wrong password to see the "incorrect email or password" message and remaining attempts. Five failures in a row lock sign-in for 30 seconds.
4. Tap the eye icon to show or hide the password.
5. Check **Remember me**, sign in with the demo account, then close the app fully and reopen it. You stay signed in.
6. Tap **Sign Out** on the dashboard and confirm.
7. Try **Forgot password?** and **Create account** (with the live password-strength meter).
8. Tap **Sign in with Google** to see the placeholder notice.

---

## 2. Features

**Login screen:** brand logo placeholder, "Welcome back" heading and subtitle, email and password fields with icons, show/hide password, animated Remember Me checkbox, Forgot Password link, Sign In button with spinner and "Signing in…" state, Google Sign-In button, Create Account link, demo credentials card.

**UX details:** staggered entrance animations, animated focus borders, shake on failed submit, press-scale feedback with Android ripple, rounded fields, soft layered shadows, gradient backdrop. Keyboard handling: `KeyboardAvoidingView` plus a scroll view, "Next" moves between fields, "Done" submits, drag to dismiss. Responsive: sizes scale with screen width (320dp to tablets), content width is capped at 460dp, and the layout is safe-area and edge-to-edge aware (Android 15+). Accessibility: labels, roles, live-region error messages, and 44dp+ touch targets.

**Validation:** empty fields, email format, password minimum length (login), and full password rules on registration (length, upper, lower, number, symbol) with a strength meter, password confirmation, and a Terms checkbox. Errors appear on blur and on submit, and clear while typing.

**Flows:** Login → Dashboard, Login ⇄ Register, Login ⇄ Forgot Password, Dashboard → Logout (with confirmation). Auth-aware navigation stops the back button from returning to the Dashboard after sign-out.

---

## 3. Tech stack (versions pinned and checked together)

| Package | Version |
|---|---|
| react-native | 0.88.2 (New Architecture, Hermes) |
| react | 19.3.0 |
| typescript | 6.x |
| @react-navigation/native / native-stack | 7.5.3 / 7.21.2 |
| react-native-screens | 4.31.0 |
| react-native-safe-area-context | 5.11.1 |
| react-native-svg | 15.16.2 (logo, icons, gradients) |
| @react-native-async-storage/async-storage | 2.2.0 |
| Jest + @testing-library/react-native | 29 / 14.1.1 |

Android: `minSdk 24` (Android 7.0+), `compileSdk 37`, `targetSdk 36`, Gradle 9.4.1 (wrapper), Kotlin 2.2.0, NDK 27.1.12297006.

---

## 4. Project structure

```
LoginApp/
├── App.tsx                     # Root: SafeArea + AuthProvider + Navigator
├── index.js                    # App registry entry
├── src/
│   ├── config/app.ts           # Brand name, DEMO flag, demo credentials
│   ├── theme/                  # colors, spacing/radius/scale, typography, shadows
│   ├── utils/validation.ts     # Pure validation rules (unit tested)
│   ├── services/
│   │   ├── authService.ts      # ⚠️ MOCK API, replace with real backend calls
│   │   └── storage.ts          # AsyncStorage helpers
│   ├── context/AuthContext.tsx # Session state, Remember Me, restore on launch
│   ├── navigation/             # Auth stack vs App stack, typed routes
│   ├── hooks/                  # Entrance and shake animations
│   ├── components/             # TextField, PrimaryButton, Checkbox, BrandLogo, ...
│   └── screens/                # Login, Register, ForgotPassword, Dashboard, Splash
├── __tests__/                  # Validation, auth service and full UI-flow tests
├── android/                    # Native Android project (open this in Android Studio)
└── scripts/gradle.js           # Cross-platform Gradle runner used by npm scripts
```

---

## 5. Prerequisites

| Tool | Version | Notes |
|---|---|---|
| Node.js | **22.11 or newer** (LTS) | https://nodejs.org |
| JDK | **17** | React Native's Gradle plugin builds with a Java 17 toolchain. Use Android Studio's bundled JDK only if it is 17; otherwise install Temurin 17. |
| Android Studio | Latest stable | Includes the SDK Manager and Emulator |
| Android SDK | Platform **37** (Android 16/17) and Build-Tools **37.0.0** | Installed through SDK Manager |
| Android NDK | 27.1.12297006 | Android Studio installs it on first build, or add it via SDK Manager → SDK Tools → NDK (Side by side) |

### Environment variables

**Windows** (System Properties → Environment Variables):
```
ANDROID_HOME = C:\Users\<you>\AppData\Local\Android\Sdk
JAVA_HOME    = C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot
Path        += %ANDROID_HOME%\platform-tools
Path        += %ANDROID_HOME%\emulator
```

**macOS / Linux** (`~/.zshrc` or `~/.bashrc`):
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk     # Linux: $HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools
export JAVA_HOME=$(/usr/libexec/java_home -v 17)  # macOS; on Linux point to your JDK 17
```

Check with `node -v`, `java -version` (should show 17), and `adb --version`. You can also run `npx react-native doctor`.

---

## 6. Android Studio setup, step by step

1. **Install dependencies** (from the project root):
   ```bash
   npm install
   ```
2. **Open the Android project:** Android Studio → **Open** → choose the **`LoginApp/android`** folder (not the root).
3. **Set the Gradle JDK:** *Settings → Build, Execution, Deployment → Build Tools → Gradle → Gradle JDK* → choose a **JDK 17** installation.
4. **Install SDK packages:** *Tools → SDK Manager*
   - SDK Platforms: **Android API 37** (and 36).
   - SDK Tools: **Android SDK Build-Tools 37.0.0**, **NDK (Side by side) 27.1.12297006**, **CMake**, **Android Emulator**, **Platform-Tools**.
5. **Sync:** click **Sync Project with Gradle Files**. The first sync downloads Gradle 9.4.1 and dependencies, which can take several minutes.
6. Android Studio creates `android/local.properties` with `sdk.dir` automatically. If it doesn't, create it:
   ```
   sdk.dir=C\:\\Users\\<you>\\AppData\\Local\\Android\\Sdk
   ```

---

## 7. Run on the Android Emulator

1. Android Studio → **Device Manager** → **Create Virtual Device** → e.g. *Pixel 8* → system image **API 35 or 36 (x86_64, Google APIs)** → Finish → ▶ Start.
2. In a terminal at the project root, start Metro (the JS bundler):
   ```bash
   npm start
   ```
3. In a second terminal:
   ```bash
   npm run android
   ```
   You can also press **Run ▶** in Android Studio with the `app` configuration while Metro is running.

Useful: press `r` in the Metro terminal to reload, and `d` (or `Ctrl+M` in the emulator) to open the dev menu.

## 8. Run on a physical Android device

1. On the phone: *Settings → About phone → tap **Build number** 7 times* to enable Developer options.
2. *Settings → System → Developer options →* turn on **USB debugging**.
3. Connect by USB, accept the "Allow USB debugging?" prompt, then check:
   ```bash
   adb devices        # your device should be listed as "device"
   ```
4. Run:
   ```bash
   npm start
   npm run android    # in a second terminal
   ```
5. If the app can't reach Metro, run `adb reverse tcp:8081 tcp:8081` and reload.
   For **Wi-Fi debugging** (Android 11+), use *Developer options → Wireless debugging → Pair device*, then `adb pair <ip:port>` and `adb connect <ip:port>`.

Want to demo without a laptop or Metro? Install the **release APK** (below), which bundles the JavaScript inside.

---

## 9. Build APKs

### Debug APK (needs Metro running)
```bash
npm run apk:debug
# or: cd android && ./gradlew assembleDebug     (Windows: gradlew.bat assembleDebug)
```
Output: `android/app/build/outputs/apk/debug/app-debug.apk`

### Release APK (standalone, best for client demos)
```bash
npm run apk:release
# or: cd android && ./gradlew assembleRelease
```
Output: `android/app/build/outputs/apk/release/app-release.apk`

Install it on a connected device with:
```bash
adb install -r android/app/build/outputs/apk/release/app-release.apk
```
Without a production keystore, the release build is signed with the **debug key**. That is fine for demos and sideloading but **not for the Play Store**.

The APK includes all 4 CPU architectures. For a smaller demo APK, build only for phones:
`cd android && ./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a`

### Generate a signed release APK / AAB (for the Play Store)

1. Create an upload keystore (keep it and its passwords safe; never commit it):
   ```bash
   keytool -genkeypair -v -storetype PKCS12 -keystore sonydig-upload.keystore \
     -alias sonydig-upload -keyalg RSA -keysize 2048 -validity 10000
   ```
2. Move `sonydig-upload.keystore` into `android/app/`.
3. Add these to `~/.gradle/gradle.properties` (recommended) or `android/gradle.properties`:
   ```properties
   SONYDIG_UPLOAD_STORE_FILE=sonydig-upload.keystore
   SONYDIG_UPLOAD_KEY_ALIAS=sonydig-upload
   SONYDIG_UPLOAD_STORE_PASSWORD=*****
   SONYDIG_UPLOAD_KEY_PASSWORD=*****
   ```
4. Build:
   ```bash
   cd android
   ./gradlew assembleRelease   # signed APK
   ./gradlew bundleRelease     # signed AAB → android/app/build/outputs/bundle/release/
   ```
   `android/app/build.gradle` uses the release key automatically when these properties exist.

---

## 10. Quality checks

```bash
npm run typecheck   # TypeScript
npm run lint        # ESLint (@react-native config)
npm test            # Jest: 34 tests (validation, mock auth, full UI flows)
npm run verify      # all three
```

The UI-flow tests cover: required elements present, empty-field and format errors, the show/hide toggle, invalid credentials, the Google placeholder notice, demo sign-in → dashboard → logout, Remember Me persisting (and not persisting) the session, session restore on launch, Forgot Password, and Register → sign in with the new account.

---

## 11. Troubleshooting

| Problem | Fix |
|---|---|
| `SDK location not found` | Create `android/local.properties` with `sdk.dir=...` (section 6). |
| `Cannot find a Java installation ... languageVersion=17` | Install JDK 17 and set it as the Gradle JDK / `JAVA_HOME`. |
| `Failed to install the app ... no connected devices` | Start an emulator or check `adb devices`. |
| Red screen "Unable to load script" | Start Metro (`npm start`); on a USB device run `adb reverse tcp:8081 tcp:8081`. |
| Strange cached errors after changing packages | `npm run start:reset` and `npm run clean:android`. |
| Windows long-path / CMake errors | Keep the project in a short path such as `C:\dev\LoginApp`. Enable long paths: `git config --system core.longpaths true` and the Windows `LongPathsEnabled` registry setting. |
| First build is very slow | Normal. Gradle and the NDK download a lot once; later builds are much faster. |

---

## 12. Going to production

1. **Real authentication:** replace the function bodies in `src/services/authService.ts` (`signIn`, `register`, `requestPasswordReset`, `signOut`) with calls to your API, keeping the same signatures. Map server errors to `AuthError` codes.
2. **Secure token storage:** store tokens in the Android Keystore (e.g. `react-native-keychain`) instead of AsyncStorage, and add refresh-token handling.
3. **Google Sign-In:** add `@react-native-google-signin/google-signin`, create an OAuth client in Google Cloud Console (Android type, with your package name `com.loginapp` and the SHA-1 from `cd android && ./gradlew signingReport`), and call it from `handleGoogle` in `src/screens/LoginScreen.tsx`. Verify the ID token on your backend.
4. **Turn off demo mode:** set `demoMode: false` in `src/config/app.ts` (hides the demo badge and credentials) and remove `DEMO_ACCOUNTS`.
5. **Branding:** replace the logo in `src/components/BrandLogo.tsx`, the colours in `src/theme/colors.ts`, the app name in `android/app/src/main/res/values/strings.xml`, and the launcher icons in `android/app/src/main/res/mipmap-*`. To change the Android package id, rename `applicationId`/`namespace` in `android/app/build.gradle` and move the Kotlin sources to match.
6. Enable `enableProguardInReleaseBuilds` and test the release build.

---

## 13. Build verification (what was checked during development)

| Check | Result |
|---|---|
| `npm install` (pinned versions, no peer conflicts) | ✅ Passed |
| `tsc --noEmit` | ✅ 0 errors |
| `eslint .` | ✅ 0 errors, 0 warnings |
| `jest` | ✅ 34 / 34 tests passing |
| Production Android JS bundle (`react-native bundle --platform android --dev false`) | ✅ Built (1.4 MB, 19 assets) |
| Gradle `assembleDebug` / `assembleRelease` | ⚠️ Not run in the build environment: it had no Android SDK and no access to Google's Maven repository. Run section 9 on a machine with Android Studio. |

---

## 14. Web preview and Vercel deployment

The same screens also run in a browser through **react-native-web** (setup in `web/`). This is for demos only; the Android app does not use it.

```bash
npm run web         # local dev server at http://localhost:5173
npm run build:web   # static site in web-dist/
```

**Vercel:** import the GitHub repo and deploy. `vercel.json` already sets the build command (`npm run build:web`), the output folder (`web-dist`) and the Framework Preset (Other), so no dashboard settings are needed. If you changed settings in the Vercel dashboard earlier, clear any overrides under *Project → Settings → Build & Deployment* so `vercel.json` is used. Use Node.js 22.x (*Settings → Build & Deployment → Node.js Version*).

In the browser, the Android pop-up dialogs (Google notice, sign-out confirmation) appear as in-page dialogs, and Remember Me uses the browser's local storage.
