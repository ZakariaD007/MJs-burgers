const Footer = () => {
  return (
    <footer className="checker-border-top bg-foreground text-primary-foreground py-10">
      <div className="container text-center">
        <p className="font-display text-2xl tracking-wider mb-2">MJ's Burgers</p>
        <p className="font-display text-xs sm:text-sm tracking-[0.16em] sm:tracking-[0.3em] text-primary-foreground/70 mb-6">
          MJ'NEERD TO PERFECTION
        </p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-6">
          <a href="https://www.instagram.com/mjsburgerscpt/?hl=en" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">
            Instagram
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">
            TikTok
          </a>
          <a href="https://wa.me/2761602npm run 69" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">
            WhatsApp
          </a>
        </div>
        <p className="text-primary-foreground/50 text-xs">
          &copy; MJ's Burgers. EST. 2023. Cape Town, South Africa.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
