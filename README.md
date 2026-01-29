# SlotStars - A Modern Next.js Play-Money Gaming App

This is a feature-rich, monetization-ready gaming application built with a modern tech stack. It's designed for entertainment, using a virtual currency ("Coins") and is fully compliant with Google Play policies for play-money games.

## Features

*   **Firebase Authentication:** Secure sign-up and login with Email/Password and Google.
*   **Rich Game Library:**
    *   **20+ Themed Slot Games:** A wide variety of slot machines with unique symbols and themes.
    *   **Aviator Crash Game:** An engaging, real-time crash game where players cash out before the plane crashes.
*   **AI Game Recommender:** A Genkit-powered AI that suggests new game themes to users based on their play history.
*   **Leaderboard:** A global leaderboard to foster competition among top players.
*   **In-App Economy:**
    *   **Virtual Currency:** Users start with and can earn "Coins".
    *   **Daily Bonus:** A dialog that rewards users with free coins for logging in daily.
    *   **Coin Store:** A dedicated page where users can acquire more coins (simulation of IAP).
    *   **VIP Pass:** A premium subscription model with exclusive benefits (simulation).
*   **Modern & Responsive UI:** Built with ShadCN UI and Tailwind CSS for a beautiful experience on all devices.

## Tech Stack

*   **Framework:** [Next.js](https://nextjs.org/) 15 (App Router)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **UI:** [React](https://react.dev/), [ShadCN UI](https://ui.shadcn.com/), [Tailwind CSS](https://tailwindcss.com/)
*   **Backend & Database:** [Firebase](https://firebase.google.com/) (Authentication & Firestore)
*   **Generative AI:** [Genkit](https://firebase.google.com/docs/genkit) (for the AI Game Recommender)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js (v18 or later)
*   npm

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/your_username_/Project-Name.git
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```
3.  Run the development server
    ```sh
    npm run dev
    ```
    Open [http://localhost:9002](http://localhost:9002) to view it in the browser.

## Monetization

This application is designed around a **play-money** model, making it compliant with app store policies that restrict real-money gambling. Revenue is generated through:

1.  **In-App Purchases (IAP):** Users can purchase packs of "Coins" to extend their playtime. The current implementation simulates these purchases and is ready for integration with Google Play Billing.
2.  **VIP Subscription:** A monthly subscription offers users premium benefits like bonus multipliers, an ad-free experience, and exclusive content. This is also simulated and ready for full integration.

## Important Disclaimer

**This application is for entertainment purposes only.**

The games within this application use virtual currency ("Coins") only and do not offer any opportunity to win real money or prizes. "Coins" have no real-world value. This application does not involve real-money gambling.

The application is intended for an adult audience (18+). Success in this game does not imply future success at real money gambling. Please play responsibly.
