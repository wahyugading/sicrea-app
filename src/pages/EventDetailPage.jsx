import { Calendar, MapPin, Users, Clock, Tag, User, ChevronLeft } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function EventDetailPage({ event, onNavigate, userRole }) {
  const formatPrice = (price) => {
    if (price === 0) return 'Gratis';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  const spotsLeft = event.kuota - event.jumlahTerdaftar;
  const isFull = spotsLeft === 0;

  const handleRegister = () => {
    if (userRole === 'guest') {
      onNavigate('login');
    } else {
      onNavigate('register-event', event.id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-orange-50/30 py-8">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => onNavigate('events')}
          className="mb-6"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Kembali ke Events
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-video">
              <ImageWithFallback
                src={event.image}
                alt={event.nama}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <Badge className="bg-white/90 text-foreground border-0 shadow-sm text-base px-4 py-1">
                  {event.kategori}
                </Badge>
              </div>
            </div>

            {/* Title and Description */}
            <div>
              <h1 className="text-3xl lg:text-4xl mb-4">{event.nama}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {event.deskripsi}
              </p>
            </div>

            {/* Event Details */}
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4">Detail Event</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-2 rounded-lg border border-orange-100">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Tanggal</p>
                      <p className="font-medium">{formatDate(event.tanggal)}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-2 rounded-lg border border-orange-100">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Waktu</p>
                      <p className="font-medium">{event.waktu} WIB</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-2 rounded-lg border border-orange-100">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Lokasi</p>
                      <p className="font-medium">{event.tempat}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-2 rounded-lg border border-orange-100">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Kuota Peserta</p>
                      <p className="font-medium">
                        {event.jumlahTerdaftar}/{event.kuota} peserta terdaftar
                      </p>
                      {spotsLeft > 0 && spotsLeft <= 5 && (
                        <p className="text-sm text-destructive mt-1">
                          Hanya tersisa {spotsLeft} kursi!
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Instructor Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4">Instruktur</h3>
                <div className="flex items-start gap-4">
                  <ImageWithFallback
                    src={event.instruktur.foto}
                    alt={event.instruktur.nama}
                    className="w-16 h-16 rounded-full object-cover border-2 border-orange-100"
                  />
                  <div>
                    <h4>{event.instruktur.nama}</h4>
                    <p className="text-muted-foreground mt-1">{event.instruktur.bio}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 shadow-lg">
              <CardContent className="p-6">
                <div className="mb-6">
                  <p className="text-sm text-muted-foreground mb-2">Harga</p>
                  <p className="text-3xl font-semibold text-primary">
                    {formatPrice(event.harga)}
                  </p>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Status</span>
                    {isFull ? (
                      <Badge variant="destructive">Penuh</Badge>
                    ) : spotsLeft <= 5 ? (
                      <Badge variant="destructive">Hampir Penuh</Badge>
                    ) : (
                      <Badge className="bg-green-500 hover:bg-green-600">Tersedia</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Sisa Kursi</span>
                    <span className="font-medium">{spotsLeft} kursi</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Kategori</span>
                    <span className="font-medium">{event.kategori}</span>
                  </div>
                </div>

                <Button
                  onClick={handleRegister}
                  disabled={isFull}
                  className="w-full bg-primary hover:bg-primary/90 text-base h-12"
                >
                  {userRole === 'guest' ? 'Login untuk Daftar' : isFull ? 'Event Penuh' : 'Daftar Sekarang'}
                </Button>

                {userRole === 'guest' && (
                  <p className="text-xs text-center text-muted-foreground mt-3">
                    Anda harus login terlebih dahulu untuk mendaftar event
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
