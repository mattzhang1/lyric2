
import React from 'react';

const StitchRenderer: React.FC = () => {
  return (
    <div className="min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 glass-nav border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="relative size-8 flex items-center justify-center">
              <svg className="size-full text-white" fill="none" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="3"></circle>
                <rect fill="currentColor" height="60" width="3" x="48.5" y="20"></rect>
              </svg>
            </div>
            <h2 className="text-xl font-bold tracking-[0.25em] uppercase text-glow-white whitespace-nowrap">Lyric</h2>
          </div>
          <nav className="hidden md:flex items-center gap-12">
            <a className="text-[10px] uppercase tracking-[0.3em] font-semibold text-white/50 hover:text-white transition-colors" href="#">Brands</a>
            <a className="text-[10px] uppercase tracking-[0.3em] font-semibold text-white/50 hover:text-white transition-colors" href="#">Technology</a>
            <a className="text-[10px] uppercase tracking-[0.3em] font-semibold text-white/50 hover:text-white transition-colors" href="#">Philosophy</a>
          </nav>
          <div className="flex items-center gap-6">
            <a 
              href="mailto:hello@lyric.group"
              className="group flex items-center justify-center rounded border border-white/10 hover:border-primary hover:bg-primary/5 h-10 px-8 text-[10px] font-bold uppercase tracking-[0.2em] transition-all"
            >
              Inquire
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="relative h-screen w-full overflow-hidden flex flex-col justify-center items-center">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700 brightness-[1.15] contrast-[1.1]" 
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(5, 5, 7, 0.9) 0%, rgba(5, 5, 7, 0.4) 40%, rgba(5, 5, 7, 0.4) 60%, rgba(5, 5, 7, 0.9) 100%), 
                                linear-gradient(to right, rgba(5, 5, 7, 0.9) 0%, rgba(5, 5, 7, 0.1) 50%, rgba(5, 5, 7, 0.9) 100%), 
                                url("https://lh3.googleusercontent.com/aida-public/AB6AXuA5u0LL1Jdr40VVwANg3Ts68WPUDOP0dwA6lMPu2LGP2R-mHnhAcE11eyw94_Bni3Z6Kdtaz8xJpwpR4Rt3ISu2reLN45aY0JVBAzHYAa-QTcIgi_raiGw_XG1XK19qWS1i2ZkpaBfTr3ubJ7NuIzRaD0ufGlYu6G557YenznfON_ByrPOkQvlXfYqk0v-3fISDmbV251H7OY6_RHWzvyjc7fs7ryxA6jBni_9tmRpKT07QQFLl5GqJ8VweBVRIkMPBsBvuKY0e5GV2")`
            }}
          >
          </div>
          <div className="absolute inset-0 rim-light-overlay pointer-events-none opacity-60"></div>
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_20%,rgba(5,5,7,0.7)_100%)]"></div>
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.9)]"></div>
          
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center">
            <div className="flex flex-col items-center">
              <h1 className="text-4xl md:text-7xl font-black leading-[1.2] tracking-[0.12em] uppercase max-w-5xl">
                The Future of Retail <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-blue-400 text-glow">
                  Is Autonomous
                </span>
              </h1>
              <div className="mt-16">
                <span className="font-mono text-blue-100 text-[12px] md:text-sm tracking-[1.2em] uppercase text-glow-sharp font-bold">
                  Coming Soon
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default StitchRenderer;
