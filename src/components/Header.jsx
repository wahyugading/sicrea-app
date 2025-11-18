import { Flame, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';

export function Header({ currentPage, onNavigate, userRole = 'guest', onLogout }) {
  const handleNavigate = (page) => {
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-50 bg-krem border-b-4 border-pink shadow-playful-lg">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <div className="gradient-pink-warm p-2 rounded-playful shadow-playful">
              <Flame className="w-6 h-6 text-maroon" />
            </div>
            <span className="text-xl font-symphony font-bold text-maroon">
              Kreasi Hangat
            </span>
          </button>

          {/* Navigation (visible on all sizes) */}
          <nav className="flex items-center gap-4 flex-wrap">
            <button 
              onClick={() => handleNavigate('home')}
              className={`font-open-sans px-4 py-2 rounded-playful transition-all ${
                currentPage === 'home' 
                  ? 'bg-pink text-maroon font-semibold shadow-playful' 
                  : 'text-maroon hover:bg-pink/30 hover:scale-105'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => handleNavigate('events')}
              className={`font-open-sans px-4 py-2 rounded-playful transition-all ${
                currentPage === 'events' 
                  ? 'bg-pink text-maroon font-semibold shadow-playful' 
                  : 'text-maroon hover:bg-pink/30 hover:scale-105'
              }`}
            >
              Events
            </button>
            <button 
              onClick={() => handleNavigate('portfolio')}
              className={`font-open-sans px-4 py-2 rounded-playful transition-all ${
                currentPage === 'portfolio' 
                  ? 'bg-pink text-maroon font-semibold shadow-playful' 
                  : 'text-maroon hover:bg-pink/30 hover:scale-105'
              }`}
            >
              Portofolio
            </button>
            <button 
              onClick={() => handleNavigate('partnership')}
              className={`font-open-sans px-4 py-2 rounded-playful transition-all ${
                currentPage === 'partnership' 
                  ? 'bg-pink text-maroon font-semibold shadow-playful' 
                  : 'text-maroon hover:bg-pink/30 hover:scale-105'
              }`}
            >
              Partnership
            </button>
            <button 
              onClick={() => handleNavigate('about')}
              className={`font-open-sans px-4 py-2 rounded-playful transition-all ${
                currentPage === 'about' 
                  ? 'bg-pink text-maroon font-semibold shadow-playful' 
                  : 'text-maroon hover:bg-pink/30 hover:scale-105'
              }`}
            >
              Tentang Kami
            </button>
          </nav>

          {/* Auth Buttons (visible on all sizes) */}
          <div className="flex items-center gap-3 flex-wrap">
            {userRole === 'guest' ? (
              <>
                <Button 
                  variant="ghost" 
                  onClick={() => handleNavigate('login')}
                  className="hover:bg-pink/30 text-maroon font-open-sans"
                >
                  Login
                </Button>
                <Button 
                  onClick={() => handleNavigate('register')}
                  className="btn-maroon"
                >
                  Registrasi
                </Button>
              </>
            ) : userRole === 'user' ? (
              <>
                <Button 
                  variant="ghost" 
                  onClick={() => handleNavigate('profile')}
                  className="hover:bg-pink/30 text-maroon font-open-sans"
                >
                  Profil Saya
                </Button>
                <Button 
                  variant="outline" 
                  onClick={onLogout}
                  className="border-2 border-pink text-maroon hover:bg-pink hover:text-maroon font-open-sans"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  onClick={() => handleNavigate('admin')}
                  className="hover:bg-pink/30 text-maroon font-open-sans"
                >
                  Dashboard Admin
                </Button>
                <Button 
                  variant="outline" 
                  onClick={onLogout}
                  className="border-2 border-pink text-maroon hover:bg-pink hover:text-maroon font-open-sans"
                >
                  Logout
                </Button>
              </>
            )}
          </div>

          {/* Mobile menu button removed — navigation is always visible */}
        </div>

        {/* Mobile-specific collapsed menu removed; navigation and auth buttons remain visible across sizes. */}
      </div>
    </header>
  );
}
