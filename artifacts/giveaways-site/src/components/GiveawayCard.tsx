import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Calendar, Trophy, X, User, Loader2, CheckCircle2 } from 'lucide-react';
import { Giveaway } from '@workspace/api-client-react/src/generated/api.schemas';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Countdown } from './Countdown';
import { format } from 'date-fns';

export function GiveawayCard({ giveaway, index }: { giveaway: Giveaway; index: number }) {
  const isEnded = new Date(giveaway.endsAt) < new Date() || !giveaway.isActive;
  const imageUrl = giveaway.imageUrl || `${import.meta.env.BASE_URL}images/default-giveaway.png`;

  const [modalOpen, setModalOpen] = useState(false);
  const [username, setUsername] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleEnterClick = () => {
    setUsername('');
    setStatus('idle');
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch(`/api/giveaways/${giveaway.id}/enter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMsg(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again.');
    }
  };

  const handleClose = () => {
    setModalOpen(false);
    setTimeout(() => {
      setStatus('idle');
      setUsername('');
      setErrorMsg('');
    }, 300);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
        className="group relative flex flex-col h-full glass-panel rounded-3xl overflow-hidden"
      >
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

            <Button
              variant={isEnded ? "outline" : "glow"}
              className="w-full group/btn"
              disabled={isEnded}
              onClick={isEnded ? undefined : handleEnterClick}
            >
              {isEnded ? (
                "Giveaway Closed"
              ) : (
                <>
                  <Gift className="w-5 h-5 mr-2 group-hover/btn:rotate-12 transition-transform" />
                  Enter Giveaway
                </>
              )}
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Username Entry Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
            onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative w-full max-w-md rounded-3xl overflow-hidden"
              style={{ background: 'hsl(var(--card))', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              {/* Header */}
              <div className="relative h-28 overflow-hidden">
                <img src={imageUrl} alt={giveaway.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70" />
                <button
                  onClick={handleClose}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 left-4">
                  <p className="text-white font-bold text-lg leading-tight">{giveaway.title}</p>
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-4 gap-3"
                  >
                    <CheckCircle2 className="w-14 h-14 text-green-400" />
                    <p className="text-white font-bold text-xl">You're entered!</p>
                    <p className="text-muted-foreground text-sm">Good luck, <span className="text-white font-semibold">{username}</span>! 🎉</p>
                    <Button variant="outline" className="mt-2 w-full" onClick={handleClose}>
                      Close
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <p className="text-white font-semibold text-base mb-1">Enter your username</p>
                      <p className="text-muted-foreground text-sm mb-4">We'll use this to contact you if you win.</p>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="text"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="Your username"
                          autoFocus
                          disabled={status === 'loading'}
                          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-white placeholder:text-muted-foreground text-sm outline-none focus:ring-2 focus:ring-primary transition-all disabled:opacity-50"
                          style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
                        />
                      </div>
                      {status === 'error' && (
                        <p className="text-red-400 text-xs mt-2">{errorMsg}</p>
                      )}
                    </div>
                    <Button
                      type="submit"
                      variant="glow"
                      className="w-full"
                      disabled={status === 'loading' || !username.trim()}
                    >
                      {status === 'loading' ? (
                        <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...</>
                      ) : (
                        <><Gift className="w-4 h-4 mr-2" /> Submit Entry</>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
