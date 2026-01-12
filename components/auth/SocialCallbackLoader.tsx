import { Loader2 } from 'lucide-react';

export default function SocialCallbackLoader() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <div className="relative flex flex-col items-center justify-center space-y-8">
        {/* Animated Background Blob */}
        <div className="absolute -z-10 h-64 w-64 animate-pulse rounded-full bg-primary/10 blur-3xl" />

        {/* Main Loader Container */}
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-card shadow-2xl ring-1 ring-border/50">
          {/* Outer Rotating Ring */}
          <div className="absolute h-full w-full animate-spin rounded-full border-4 border-primary/20 border-t-primary duration-[3s]" />

          {/* Inner Rotating Ring (Counter-clockwise) */}
          <div className="absolute h-16 w-16 animate-spin rounded-full border-4 border-primary/20 border-b-primary direction-reverse duration-[2s]" />

          {/* Center Icon */}
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>

        {/* Text Content */}
        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground animate-in fade-in slide-in-from-bottom-4 duration-700">
            Verifying your account
          </h2>
          <p className="text-muted-foreground animate-in fade-in slide-in-from-bottom-5 delay-150 duration-700">
            Please wait while we securely log you in...
          </p>
        </div>

        {/* Progress Indicators */}
        <div className="flex space-x-2">
          <div className="h-2 w-2 animate-bounce rounded-full bg-primary delay-0" />
          <div className="h-2 w-2 animate-bounce rounded-full bg-primary delay-150" />
          <div className="h-2 w-2 animate-bounce rounded-full bg-primary delay-300" />
        </div>
      </div>
    </div>
  );
}
