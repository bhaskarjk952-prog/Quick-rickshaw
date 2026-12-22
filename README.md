# Quick Rickshaw – Android prototype

This is an Expo / React Native starter app for Quick Rickshaw.

## Current prototype features
- Passenger and Driver tabs in one app
- Pickup and destination fields
- Auto-rickshaw and e-rickshaw selection
- Cash / Online payment choice (selection only; no payment processing)
- Demo booking confirmation
- Driver online toggle (local demo state)
- 10% commission calculation

## Important limitations
This is a front-end prototype, **not a production ride-hailing service**.
It does not yet include OTP authentication, live GPS, maps, backend database,
real-time driver matching, push notifications, payment gateway, refunds,
admin web panel, or verified driver onboarding. Do not collect real customer
payments or rely on it for live rides until these systems and safety checks
are implemented and tested.

## Run the prototype
1. Install Node.js on a computer.
2. Extract this ZIP and open a terminal in the project folder.
3. Run `npm install`.
4. Run `npx expo start`.
5. Install Expo Go on an Android phone and scan the QR code.

## Build an installable APK
1. Create an Expo account and install EAS CLI: `npm install -g eas-cli`.
2. Run `eas login`.
3. In this folder run `eas build:configure`.
4. Run `eas build -p android --profile preview`.
5. Expo's build page will provide the APK when the cloud build finishes.

A developer should add a secure backend, authentication, location permissions,
driver verification, pricing rules, online payments and admin controls before
public launch. The 10% commission must be recorded transparently and applied
only according to the agreed completed-ride policy.
