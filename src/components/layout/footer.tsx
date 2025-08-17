import { Orbit } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Orbit className="h-5 w-5 text-muted-foreground" />
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} WideOrbit 3D. All rights reserved.
          </p>
        </div>
        <p className="text-xs text-muted-foreground">A wholly owned subsidiary within the Lumine Group companies.</p>
      </div>
    </footer>
  );
}
