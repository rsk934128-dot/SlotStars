'use client';

import { ShieldAlert } from 'lucide-react';

export function Disclaimer() {
  return (
    <footer className="mt-16 border-t border-border/40 py-8 text-center text-sm text-muted-foreground bg-background">
      <div className="container mx-auto max-w-3xl space-y-4">
        <div className="flex items-center justify-center gap-2">
          <ShieldAlert className="h-5 w-5 text-amber-500" />
          <h3 className="font-semibold text-foreground">Responsible Gaming & Important Notice</h3>
        </div>
        <p>
          This game is intended for an adult audience (18+) and is for entertainment purposes only.
          All games on this platform use virtual currency (&quot;Coins&quot;) and do not offer any opportunity to win real money or prizes.
        </p>
        <p>
          &quot;Coins&quot; have no real-world value and cannot be exchanged for cash, transferred, or redeemed for any item of monetary value.
          Success in this game does not imply future success at real money gambling. Please play responsibly.
        </p>
        <p>This is a play-money game and does not involve real-money gambling.</p>
      </div>
    </footer>
  );
}
