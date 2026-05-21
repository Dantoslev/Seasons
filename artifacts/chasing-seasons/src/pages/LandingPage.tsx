import { motion } from "framer-motion";
import { SiSpotify, SiInstagram, SiSoundcloud, SiApplemusic } from "react-icons/si";
import { AudioPlayer } from "@/components/AudioPlayer";

export default function LandingPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="min-h-[100dvh] w-full bg-background relative overflow-hidden selection:bg-primary/30">
      {/* Cinematic ambient background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-black blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12 md:py-24 flex flex-col items-center min-h-[100dvh]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-4xl mx-auto flex flex-col items-center text-center gap-12"
        >
          {/* Status Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium tracking-widest uppercase backdrop-blur-sm">
              Coming Soon
            </span>
          </motion.div>

          {/* Hero Content */}
          <motion.div variants={itemVariants} className="flex flex-col items-center gap-8 w-full">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-sm overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/10 group">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />
              <img 
                src="/artwork.png" 
                alt="Chasing Seasons by urid4n" 
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
                data-testid="img-artwork"
              />
            </div>

            <div className="flex flex-col items-center gap-2">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground drop-shadow-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                CHASING<br />SEASONS
              </h1>
              <h2 className="text-xl md:text-2xl text-muted-foreground font-light tracking-widest uppercase mt-4">
                urid4n
              </h2>
            </div>
          </motion.div>

          {/* Audio Player */}
          <motion.div variants={itemVariants} className="w-full mt-8">
            <AudioPlayer />
          </motion.div>

          {/* Links Section */}
          <motion.div variants={itemVariants} className="w-full max-w-md flex flex-col gap-4 mt-8">
            <a 
              href="https://open.spotify.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between w-full p-4 rounded-xl bg-card border border-white/10 hover:border-primary/50 hover:bg-white/5 transition-all duration-300"
              data-testid="link-spotify"
            >
              <div className="flex items-center gap-4">
                <SiSpotify className="w-6 h-6 text-[#1DB954] group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium text-foreground">Pre-Save on Spotify</span>
              </div>
            </a>
            
            <a 
              href="https://www.instagram.com/urid4n/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between w-full p-4 rounded-xl bg-card border border-white/10 hover:border-pink-500/50 hover:bg-white/5 transition-all duration-300"
              data-testid="link-instagram"
            >
              <div className="flex items-center gap-4">
                <SiInstagram className="w-6 h-6 text-pink-500 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium text-foreground">Follow on Instagram</span>
              </div>
            </a>

            <a 
              href="https://soundcloud.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between w-full p-4 rounded-xl bg-card border border-white/10 hover:border-[#ff5500]/50 hover:bg-white/5 transition-all duration-300"
              data-testid="link-soundcloud"
            >
              <div className="flex items-center gap-4">
                <SiSoundcloud className="w-6 h-6 text-[#ff5500] group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium text-foreground">Listen on SoundCloud</span>
              </div>
            </a>

            <a 
              href="https://music.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between w-full p-4 rounded-xl bg-card border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all duration-300"
              data-testid="link-applemusic"
            >
              <div className="flex items-center gap-4">
                <SiApplemusic className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
                <span className="font-medium text-foreground">Apple Music</span>
              </div>
            </a>
          </motion.div>

          {/* Footer */}
          <motion.div variants={itemVariants} className="mt-16 text-center text-muted-foreground flex flex-col gap-2 pb-8">
            <p className="text-sm">© 2026 urid4n. All rights reserved.</p>
            <p className="text-xs opacity-50">Distributed via RouteNote</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
