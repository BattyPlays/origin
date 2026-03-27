import { motion } from 'framer-motion';
import { useListGiveaways } from '@workspace/api-client-react';
import { GiveawayCard } from '@/components/GiveawayCard';
import { Sparkles, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  const { data: giveaways, isLoading, isError } = useListGiveaways();

  return (
    <div className="min-h-screen pb-24 relative overflow-hidden">
      {/* Dynamic Background Image */}
      <div className="absolute top-0 left-0 w-full h-[600px] overflow-hidden -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background z-10" />
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Celebration background" 
          className="w-full h-full object-cover opacity-40 mix-blend-screen"
        />
      </div>

      {/* Hero Section */}
      <header className="pt-24 pb-16 px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "backOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-accent mb-6 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-semibold tracking-wide uppercase">Exclusive Rewards</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-black text-white mb-6 leading-tight"
          >
            Active <span className="text-gradient from-primary via-accent to-secondary">Giveaways</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium"
          >
            Enter for a chance to win exclusive prizes, gear, and experiences. 
            New drops added regularly. Don't miss out!
          </motion.p>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="glass-panel rounded-3xl h-[500px] animate-pulse flex flex-col p-6">
                <div className="w-full h-48 bg-white/5 rounded-2xl mb-6" />
                <div className="w-3/4 h-8 bg-white/5 rounded-lg mb-4" />
                <div className="w-full h-4 bg-white/5 rounded-md mb-2" />
                <div className="w-5/6 h-4 bg-white/5 rounded-md mb-8" />
                <div className="mt-auto w-full h-12 bg-white/5 rounded-xl" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-24 glass-panel rounded-3xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-destructive mb-2">Oops! Something went wrong.</h3>
            <p className="text-muted-foreground">We couldn't load the giveaways right now. Please check back later.</p>
          </div>
        ) : !giveaways || giveaways.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 px-4 glass-panel rounded-3xl max-w-3xl mx-auto border-dashed border-white/20"
          >
            <div className="w-64 h-64 mx-auto mb-8 relative">
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
              <img 
                src={`${import.meta.env.BASE_URL}images/empty-state.png`} 
                alt="No active giveaways" 
                className="w-full h-full object-contain relative z-10 drop-shadow-2xl"
              />
            </div>
            <h3 className="text-3xl font-display font-bold text-white mb-4">No Active Giveaways</h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
              We're preparing something special behind the scenes. Keep your eyes peeled for the next big drop!
            </p>
            <Button variant="outline" size="lg" className="rounded-full" onClick={() => window.location.reload()}>
              Refresh Page
            </Button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
            {giveaways.map((giveaway, index) => (
              <GiveawayCard 
                key={giveaway.id} 
                giveaway={giveaway} 
                index={index} 
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
