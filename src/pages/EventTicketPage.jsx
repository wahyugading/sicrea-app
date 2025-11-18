import { Calendar, MapPin, Clock, User, CheckCircle, AlertCircle, DollarSign } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';

export function EventTicketPage({ event, registration, onNavigate }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  const getStatusBadge = () => {
    switch (registration.status) {
      case 'confirmed':
        return (
          <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-playful border-2 border-green-300">
            <CheckCircle className="w-5 h-5" />
            <span className="font-open-sans">Terkonfirmasi</span>
          </div>
        );
      case 'pending':
        return (
          <div className="flex items-center gap-2 bg-pink-muda text-maroon px-4 py-2 rounded-playful border-2 border-pink">
            <AlertCircle className="w-5 h-5" />
            <span className="font-open-sans">Menunggu Verifikasi</span>
          </div>
        );
      case 'completed':
        return (
          <div className="flex items-center gap-2 bg-krem text-maroon px-4 py-2 rounded-playful border-2 border-pink-muda">
            <CheckCircle className="w-5 h-5" />
            <span className="font-open-sans">Selesai</span>
          </div>
        );
      default:
        return null;
    }
  };

  const canRequestRefund = registration.status === 'confirmed' || registration.status === 'pending';

  return (
    <div className="min-h-screen py-8 lg:py-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('profile')}
            className="mb-4 hover:bg-pink/20 text-maroon"
          >
            ← Kembali ke Profil
          </Button>
          <h1 className="text-maroon">Detail Tiket Event</h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Event Information */}
            <div className="card-playful p-6 lg:p-8">
              <h2 className="text-maroon mb-6 text-center">INFORMASI DETAIL EVENT</h2>
              
              {/* Event Image */}
              <div className="mb-6 rounded-playful overflow-hidden border-3 border-pink-muda">
                <img 
                  src={event.image} 
                  alt={event.nama}
                  className="w-full h-64 object-cover"
                />
              </div>

              {/* Event Details */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-maroon mb-2">{event.nama}</h3>
                  <p className="text-coklat font-open-sans">{event.deskripsi}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-krem/30 rounded-playful p-3 border-2 border-pink-muda">
                    <div className="flex items-center gap-2 text-coklat mb-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">Tanggal</span>
                    </div>
                    <p className="text-maroon font-open-sans">{formatDate(event.tanggal)}</p>
                  </div>

                  <div className="bg-krem/30 rounded-playful p-3 border-2 border-pink-muda">
                    <div className="flex items-center gap-2 text-coklat mb-1">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">Waktu</span>
                    </div>
                    <p className="text-maroon font-open-sans">{event.waktu}</p>
                  </div>

                  <div className="bg-krem/30 rounded-playful p-3 border-2 border-pink-muda md:col-span-2">
                    <div className="flex items-center gap-2 text-coklat mb-1">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">Tempat</span>
                    </div>
                    <p className="text-maroon font-open-sans">{event.tempat}</p>
                  </div>

                  <div className="bg-krem/30 rounded-playful p-3 border-2 border-pink-muda">
                    <p className="text-coklat text-sm mb-1">Harga</p>
                    <p className="text-maroon font-open-sans">
                      {event.harga === 0 ? 'GRATIS' : formatPrice(event.harga)}
                    </p>
                  </div>

                  <div className="bg-krem/30 rounded-playful p-3 border-2 border-pink-muda">
                    <p className="text-coklat text-sm mb-1">Kategori</p>
                    <Badge className="bg-pink text-maroon">{event.kategori}</Badge>
                  </div>
                </div>

                <div className="bg-krem/30 rounded-playful p-3 border-2 border-pink-muda">
                  <p className="text-coklat text-sm mb-1">ID Pendaftaran</p>
                  <p className="text-maroon font-mono font-open-sans">{registration.id}</p>
                </div>
              </div>
            </div>

            {/* Status Pendaftaran & Bukti Pembayaran */}
            <div className="card-playful p-6">
              <h3 className="text-maroon mb-6 text-center">DETAIL PENDAFTARAN</h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Left: Bukti Transfer */}
                {registration.pembayaran?.bukti && (
                  <div>
                    <h4 className="text-maroon mb-3 text-center">FOTO BUKTI TRANSFER</h4>
                    <div className="bg-broken-white rounded-playful p-4 border-2 border-pink-muda">
                      <img 
                        src={registration.pembayaran.bukti}
                        alt="Bukti Transfer"
                        className="w-full h-64 object-contain rounded-lg"
                      />
                    </div>
                  </div>
                )}

                {/* Right: Status & Notes */}
                <div className="space-y-4">
                  <div>
                    <h4 className="text-maroon mb-3 text-center">STATUS</h4>
                    <div className="bg-broken-white rounded-playful p-4 border-2 border-pink-muda text-center">
                      {getStatusBadge()}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-maroon mb-3 text-center">CATATAN</h4>
                    <div className="bg-broken-white rounded-playful p-4 border-2 border-pink-muda min-h-[120px]">
                      {registration.status === 'pending' && (
                        <p className="text-maroon text-sm font-open-sans">
                          Pembayaran Anda sedang dalam proses verifikasi. 
                          Admin akan segera mengkonfirmasi dalam 1-2 hari kerja.
                        </p>
                      )}
                      
                      {registration.status === 'confirmed' && (
                        <p className="text-green-700 text-sm font-open-sans">
                          <strong>Selamat!</strong> Pendaftaran Anda telah dikonfirmasi. 
                          Kami tunggu kehadiran Anda di event ini.
                        </p>
                      )}

                      {registration.status === 'cancelled' && (
                        <p className="text-red-700 text-sm font-open-sans">
                          Pendaftaran dibatalkan. Silakan hubungi admin untuk informasi lebih lanjut.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Mentor Information */}
            <div className="card-playful p-6 lg:p-8">
              <h3 className="text-maroon mb-6 text-center">INFORMASI MENTOR</h3>
              
              <div className="flex items-start gap-4">
                <div className="shrink-0">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-3 border-pink">
                    <img 
                      src={event.instruktur.foto} 
                      alt={event.instruktur.nama}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <div className="flex-1">
                  <h4 className="text-maroon mb-2">Nama</h4>
                  <p className="text-maroon font-open-sans mb-3">{event.instruktur.nama}</p>
                  
                  <h4 className="text-maroon mb-2">Description</h4>
                  <p className="text-coklat font-open-sans text-sm leading-relaxed">
                    {event.instruktur.bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Refund Request */}
            <div className="card-playful p-6 lg:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-maroon mb-2">PENGAJUAN REFUND</h3>
                  <p className="text-coklat text-sm font-open-sans mt-2">
                    {canRequestRefund 
                      ? 'Jika Anda berhalangan hadir, ajukan refund maksimal 3 hari sebelum event.'
                      : 'Refund tidak tersedia untuk event yang telah selesai.'}
                  </p>
                </div>
                <Button 
                  onClick={() => onNavigate('refund-request', registration.id)}
                  className="bg-maroon text-white hover:bg-maroon/90 rounded-playful px-6 shrink-0"
                  disabled={!canRequestRefund}
                >
                  AJUKAN
                </Button>
              </div>

              {canRequestRefund && (
                <div className="mt-4 p-4 bg-krem/50 rounded-playful border-2 border-pink-muda">
                  <div className="flex items-start gap-2">
                    <DollarSign className="w-5 h-5 text-maroon shrink-0 mt-0.5" />
                    <div>
                      <p className="text-maroon font-open-sans text-sm">
                        <strong>Syarat & Ketentuan:</strong>
                      </p>
                      <ul className="text-coklat text-sm font-open-sans mt-2 space-y-1 list-disc list-inside">
                        <li>Refund dapat diajukan maksimal 3 hari sebelum event</li>
                        <li>Biaya admin 10% dari total pembayaran</li>
                        <li>Proses refund 3-7 hari kerja setelah disetujui</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
