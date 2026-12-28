# Security Policy

## Supported version

Only the latest commit on the `main` branch is supported.

## Reporting a vulnerability

Please do not open a public issue for a security problem. Email [nadhilarsy@gmail.com](mailto:nadhilarsy@gmail.com) with the subject `Security: Pamantiak Web` and include:

- what the problem is and which file, page or endpoint it affects
- the steps to reproduce it
- what an attacker could do with it

Do not open, copy or change other people's data while testing. Use your own local copy where you can.

## In scope

Problems in this repository, such as access to attendee data without an admin account, a gap in `firestore.rules`, or a way to change event settings without permission.

## How access works

Attendee names, WhatsApp numbers and proof links can be read only by accounts listed in the `admins` collection. The rules are in [`firestore.rules`](firestore.rules) and must be published to the Firebase project to take effect.
