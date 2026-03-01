# scanqr

Updated on 2026-03-01.

## Overview

> The latest and greatest boilerplate for Infinite Red opinions

## Tech Stack

- Node.js
- React
- React Native
- TypeScript

Detected source languages:
- TypeScript: 71 files
- Markdown: 4 files
- JavaScript: 4 files
- Kotlin: 2 files
- HTML: 1 files

## Project Structure

```text
scanqr/
- .gitignore
- android/
- app/
- app.config.ts
- app.json
- assets/
- babel.config.js
- eas.json
- ignite/
- index.tsx
- jest.config.js
- metro.config.js
- package.json
- README.md
- RELEASE_INFO.md
- scripts/
- test/
- tsconfig.json
- types/
- yarn.lock
```

## Setup and Run

```bash
cd /Users/<user>/Public/Workspace/Projects/scanqr
npm install
npm run start
npm test
```

## Available NPM Scripts

```text
adb: adb reverse tcp:9090 tcp:9090 && adb reverse tcp:3000 tcp:3000 && adb reverse tcp:9001 tcp:9001 && adb reverse tcp:8081 tcp:8081
align-deps: npx expo install --fix
android: expo run:android
build:android:device: eas build --profile development:device --platform android --local
build:android:preview: eas build --profile preview --platform android --local
build:android:prod: eas build --profile production --platform android --local
build:android:sim: eas build --profile development --platform android --local
build:ios:device: eas build --profile development:device --platform ios --local
build:ios:preview: eas build --profile preview --platform ios --local
build:ios:prod: eas build --profile production --platform ios --local
build:ios:sim: eas build --profile development --platform ios --local
bundle:web: npx expo export --platform web
compile: tsc --noEmit -p . --pretty
depcruise: depcruise app --config .dependency-cruiser.js
depcruise:graph: depcruise app --include-only "^app" --config .dependency-cruiser.js --output-type dot > app-dependency-graph.dot && dot -T svg app-dependency-graph.dot -o app-dependency-graph.svg && dot -T png app-dependency-graph.dot -o app-dependency-graph.png && rm app-dependency-graph.dot
ios: expo run:ios
lint: eslint . --fix
lint:check: eslint .
prebuild:clean: npx expo prebuild --clean
serve:web: npx serve dist
start: expo start --dev-client
test: jest
test:maestro: maestro test -e MAESTRO_APP_ID=com.pat.scanqr .maestro/flows
test:watch: jest --watch
web: expo start --web
```

## Repository

- Git branch: master
- Working tree clean: Yes
- Remotes:
- github	https://github.com/trucuit/scanqr.git (fetch)
- github	https://github.com/trucuit/scanqr.git (push)

## Notes

- This README was generated from current source structure and build metadata.
- Update commands and architecture details if project behavior changes.

## Author

- trung truc
- GitHub: https://github.com/trucuit
