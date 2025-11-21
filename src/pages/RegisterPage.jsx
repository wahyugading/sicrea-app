import React, { useState } from 'react';
import { Flame, Mail, Lock, Eye, EyeOff, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '../components/ui/card';

export default function RegisterPage({ onRegister, onNavigate, onOAuthSignIn }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGoogleSignUp = async () => {
    setError('');
    setLoading(true);
    try {
      if (onOAuthSignIn) {
        await onOAuthSignIn('google');
      } else if (onRegister) {
        // fallback: let parent know user wants to register via provider
        await onRegister({ provider: 'google' });
      } else {
        console.warn('onOAuthSignIn / onRegister not implemented');
      }
    } catch (err) {
      setError(err?.message || 'Gagal melakukan pendaftaran dengan Google.');
    } finally {
      setLoading(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Konfirmasi kata sandi tidak cocok.');
      return;
    }
    setLoading(true);
    try {
      if (onRegister) {
        await onRegister({ name: fullName.trim(), email: email.trim(), password });
      } else {
        console.warn('onRegister not implemented');
      }
    } catch (err) {
      setError(err?.message || 'Terjadi kesalahan saat mendaftar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-white flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-lg">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-rose-700 leading-tight mb-4">
            Buat akun Kreasi Hangat 
            <br />
            dan ikuti workshop favoritmu
          </h1>
          <p className="max-w-2xl mx-auto text-sm text-muted-foreground">
            Daftarkan dirimu untuk mengakses katalog event, kelola portofolio kelas, dan pantau status pembayaran dengan mudah.
          </p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Buat Akun Baru</CardTitle>
            <CardDescription>Isi data berikut untuk mendaftar workshop Kreasi Hangat.</CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Nama Lengkap</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Nama Lengkap"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="pl-10"
                    required
                    autoFocus
                    autoComplete="name"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Alamat E-mail</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="nama@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Kata Sandi</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm">Konfirmasi Kata Sandi</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="confirm"
                    name="confirm"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className="pl-10 pr-10"
                    required
                    autoComplete="new-password"
                  />
                </div>
              </div>

              {error && <p className="text-sm text-destructive">{error}</p>}

              {/* primary button — keep original background, enforce fixed height + font */}
              <Button
                type="submit"
                className="w-full h-12 rounded-full text-sm font-medium"
                disabled={loading}
              >
                {loading ? 'Memproses...' : 'Daftar Sekarang'}
              </Button>

              {/* separator with fixed height so "atau" is exactly centered between buttons */}
              <div className="relative h-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="flex-1 h-px bg-neutral-200" />
                  <span className="mx-3 px-2 text-xs text-muted-foreground bg-white">atau</span>
                  <span className="flex-1 h-px bg-neutral-200" />
                </div>
              </div>

              {/* Google button — match height/font of primary, only bg/border differ */}
              <button
                type="button"
                onClick={handleGoogleSignUp}
                disabled={loading}
                className="w-full h-12 inline-flex items-center justify-center gap-3 rounded-full border border-neutral-300 px-4 bg-white text-neutral-800 hover:bg-neutral-50 transition text-sm font-medium"
                aria-label="Daftar dengan Google"
              >
                <svg className="w-5 h-5" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                  <path fill="#EA4335" d="M24 9.5c3.9 0 7.1 1.3 9.2 2.9l6.8-6.6C35.7 3 30.2 1 24 1 14.8 1 6.9 6.7 3 14.9l7.8 6C12.7 15 17.9 9.5 24 9.5z"/>
                  <path fill="#34A853" d="M46.5 24.5c0-1.6-.1-2.8-.4-4H24v8h12.7c-.6 3.4-2.8 6.2-6 7.9l9.2 7.1C44.3 38.1 46.5 31.9 46.5 24.5z"/>
                  <path fill="#4A90E2" d="M10.8 28.9A14.8 14.8 0 0 1 10 24.5c0-1.5.2-2.9.6-4.3l-7.8-6C1.2 17.7 0 21 0 24.5c0 3.6 1.2 6.9 3.8 9.9l7-5.5z"/>
                  <path fill="#FBBC05" d="M24 46.9c6.2 0 11.7-2 15.9-5.4l-9.2-7.1c-2.4 1.5-5.4 2.5-8.7 2.5-6.2 0-11.5-5.4-12.7-12.3l-7.8 6C6.9 42.2 14.8 46.9 24 46.9z"/>
                </svg>
                <span>{loading ? 'Memproses...' : 'Daftar dengan Google'}</span>
              </button>
            </form>

            <div className="mt-6 text-center">
              <span className="text-sm text-muted-foreground">Sudah punya akun? </span>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('login')}
                className="text-primary hover:underline ml-2"
              >
                Masuk 
              </button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => onNavigate && onNavigate('home')}
            className="text-muted-foreground hover:bg-pink-200 hover:text-rose-700 hover:shadow-md px-6 py-2 rounded-full transition-colors duration-200"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
}