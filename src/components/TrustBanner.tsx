import logoSrc from '../assets/renegade-logo.png';
import teamPhotoSrc from '../assets/team-photo.avif';

function TrustBanner() {
  return (
    <div className="w-full bg-gradient-to-r from-navy via-navy to-navy border-b border-teal/20 py-4 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          {/* Logo - Left Side */}
          <div className="shrink-0">
            <img
              src={logoSrc}
              alt="Renegade Performance"
              className="h-12 w-auto sm:h-14"
            />
          </div>

          {/* Photo - Right of Logo */}
          <div className="shrink-0 hidden sm:block">
            <img
              src={teamPhotoSrc}
              alt="Renegade Performance Team"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover border-2 border-teal/40"
            />
          </div>

          {/* Text Content - Center/Right */}
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-sm font-black uppercase tracking-[0.16em] text-red">
              Get To The Next Level
            </h3>
            <p className="mt-1 text-xs leading-5 text-slate-300">
              Fun, effective CrossFit-specific nutrition coaching, programming and mindset guidance.
            </p>
            <p className="mt-2 text-xs text-slate-500">
              The system behind 23 CrossFit Games appearances, built for ordinary people. Est. 2012
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrustBanner;
