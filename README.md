# Three app store dates in early 2027

A short checklist for anyone with a live iOS or Android app. I read the rules on Apple's and Google's own pages between December 29 and 31, 2026. Every item links to its source. This isn't legal advice.

| Date | Who | What |
| --- | --- | --- |
| January 1 | Apps used in California | Ask the phone for the user's age range |
| January 12 | Every app on the App Store | Answer two new age rating questions |
| February 1 | Every active Google Play developer account | Declare trader or non-trader |

## Is your address public already?

Both stores can show it in Europe and leave it off the page you see from the US. On December 31, 2026 I opened small apps that have their code on GitHub.

| An address was public | US page | European page |
| --- | --- | --- |
| Google Play, 24 apps | 5 | 14 (UK) |
| App Store, 15 apps | 0 | 6 (Ireland) |

- [ ] Google Play: add `&gl=GB` to the end of your link and open the part about the developer.
- [ ] App Store: put `/ie/` in place of the country in your link and look under Information, Provider.
- [ ] Is it your home? Apple takes a P.O. Box from individuals. Google doesn't.

Sources: [Apple on trader details in the EU](https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/), [Google on the payments profile address](https://support.google.com/paymentscenter/answer/7161426?hl=en)

## January 1: ask for an age range

This date doesn't close anything. If your app doesn't ask yet, it still has to. For people who installed it before 2027 there is time until July 1.

- [ ] Search your project for `DeclaredAgeRange` (iOS) or `age-signals` (Android). No result means nothing asks yet.
- [ ] Treat "no" and "can't tell" as unknown. Unknown is never an adult.
- [ ] Use the answer only to show content that fits the age. Google doesn't allow it for ads or analytics.
- [ ] Try it on a real iPhone with a sandbox account. The simulator isn't reliable for this.

Apple's automatic part covers accounts made on or after January 1, 2027 and needs iOS 27.3 or later.

Sources: [Apple on age rules](https://developer.apple.com/support/age-assurance/), [Play Age Signals](https://developer.android.com/google/play/age-signals/request-age-signals)

### The Expo trap

Below iOS 26, `expo-age-range` returns `lowerBound: 18` without asking anyone. [Expo's docs](https://docs.expo.dev/versions/latest/sdk/age-range/) say so too. If you save that, a kid with an old phone is an adult in your app. [`isAdult.ts`](./isAdult.ts) turns it into `'unknown'`.

## January 12: two new answers in App Store Connect

Map app or chat app? [Which answer fits](./apple-age-rating-shared-location-dating.md)

App Store Connect > your app > App Information > Age Rating

- [ ] **Shared Location.** Yes when one person can see where another person is, live or not, exact or rough. A map that only shows people themselves is a No.
- [ ] **Dating and Relationships.** Yes when the app matches or introduces people, or has a companion with romantic talk. This makes the app 18+.
- [ ] Answer both even when both are No. A missing answer looks the same as a No on your store page.

Sources: [Apple's notice](https://developer.apple.com/news/?id=yxkh08us), [Apple's definitions](https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions/)

## February 1: trader or non-trader on Google Play

Only ads, no sales, or worried about your home address? [Common cases](./google-play-trader-or-non-trader.md)

Play Console > Manage account > Account details > About you

- [ ] Prices, in-app purchases, ads, steady sales or running it as a business all point to trader. No single one decides it.
- [ ] On a personal account a trader's address and phone number are public from March 1, 2027, for everyone. Pick the phone number first.
- [ ] Not in the EEA or the UK? Google lets you declare as a non-trader. You still have to declare.
- [ ] As a trader, confirm each app too, under Monitor and improve > Policy and programs > App content.

Source: [Google's help page](https://support.google.com/googleplay/android-developer/answer/17594752?hl=en)

## Check your own app

I made [StoreDue](https://storedue.acornfinds.com/?from=github). Paste a store link and it opens the US and the European page, and shows what they say about your address and each date. That's free. There's also a paid file for one app with the form answers and the code.

Something here wrong or out of date? Open an issue with a link to the source.

Written with AI help. Code is under the MIT license.
