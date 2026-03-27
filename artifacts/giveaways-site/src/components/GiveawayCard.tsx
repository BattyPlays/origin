import { motion } from 'framer-motion';
import { Gift, ExternalLink, Calendar, Trophy } from 'lucide-react';
import { Giveaway } from '@workspace/api-client-react/src/generated/api.schemas';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Countdown } from './Countdown';
import { format } from 'date-fns';

export function GiveawayCard({ giveaway, index }: { giveaway: Giveaway; index: number }) {
  const isEnded = new Date(giveaway.endsAt) < new Date() || !giveaway.isActive;
  
  // Use user-provided image or fallback to generated AI image
  const imageUrl = giveaway.imageUrl || `${import.meta.env.BASE_URL}images/default-giveaway.png`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="group relative flex flex-col h-full glass-panel rounded-3xl overflow-hidden"
    >
      {/* Glow Effect behind card */}
      <div className="absolute -inset-0.5 bg-gradient-to-br from-primary to-accent opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-3xl z-0 pointer-events-none" />

      {/* Image Header */}
      <div className="relative h-56 w-full overflow-hidden z-10 bg-card">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
        
        <img 
          src={imageUrl} 
          alt={giveaway.title}
          className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 items-end">
          {isEnded ? (
            <Badge variant="destructive">Ended</Badge>
          ) : (
            <Badge variant="success" className="animate-pulse">Active Now</Badge>
          )}
        </div>

        <div className="absolute bottom-4 left-4 right-4 z-20">
          <Badge variant="default" className="mb-2 bg-black/50 backdrop-blur-md border-white/20 text-white">
            <Trophy className="w-3 h-3 mr-1 text-secondary" />
            Prize: {giveaway.prize}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-6 z-10 bg-gradient-to-b from-transparent to-card">
        <h3 className="text-2xl font-display font-bold text-white mb-2 line-clamp-2">
          {giveaway.title}
        </h3>
        
        <p className="text-muted-foreground text-sm flex-grow mb-6 line-clamp-3 leading-relaxed">
          {giveaway.description}
        </p>

        <div className="mt-auto space-y-6">
          {/* Metadata Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            {!isEnded ? (
              <Countdown endDate={giveaway.endsAt} />
            ) : (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>Ended {format(new Date(giveaway.endsAt), 'MMM d, yyyy')}</span>
              </div>
            )}
          </div>

          {/* Action Button */}
          <Button 
            asChild 
            variant={isEnded ? "outline" : "glow"} 
            className="w-full group/btn"
            disabled={isEnded}
          >
            <a 
              href={isEnded ? "#" : giveaway.entryLink} 
              target={isEnded ? "_self" : "_blank"} 
              rel="noopener noreferrer"
              className={isEnded ? "pointer-events-none opacity-50" : ""}
            >
              {isEnded ? (
                "Giveaway Closed"
              ) : (
                <>
                  <Gift className="w-5 h-5 mr-2 group-hover/btn:rotate-12 transition-transform" />
                  Enter Giveaway
                  <ExternalLink className="w-4 h-4 ml-2 opacity-70" />
                </>
              )}
            </a>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
