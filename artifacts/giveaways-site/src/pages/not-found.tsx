import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <div className="glass-panel p-12 text-center rounded-3xl max-w-md border-white/10 border relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-primary/30 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-accent/30 blur-[100px] rounded-full pointer-events-none" />
        
        <h1 className="text-8xl font-display font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-4 relative z-10">
          404
        </h1>
        <h2 className="text-2xl font-bold text-white mb-4 relative z-10">Page Not Found</h2>
        <p className="text-muted-foreground mb-8 relative z-10">
          The giveaway or page you're looking for has ended or doesn't exist.
        </p>
        
        <Button asChild variant="glow" size="lg" className="relative z-10">
          <Link href="/">
            <Home className="mr-2 h-5 w-5" />
            Back to Giveaways
          </Link>
        </Button>
      </div>
    </div>
  );
}
