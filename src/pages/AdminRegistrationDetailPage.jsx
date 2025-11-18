import { useState } from 'react';
import { ArrowLeft, CheckCircle, XCircle, User, Mail, Phone, Calendar, DollarSign, Clock } from 'lucide-react';
import { AdminSidebar } from '../components/AdminSidebar';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner@2.0.3';

export function AdminRegistrationDetailPage({
  registration,
  event,
  onNavigate,
  onLogout,
  onConfirmPayment,
  onRejectPayment
}) {
  const [notes, setNotes] = useState('');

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
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const handleConfirm = () => {
    onConfirmPayment(registration.id);
    toast.success('Pembayaran berhasil dikonfirmasi');
    setTimeout(() => {
      onNavigate('admin-participants', event.id);
    }, 1000);
  };

  const handleReject = () => {
    if (!notes.trim()) {
      toast.error('Mohon masukkan catatan untuk penolakan');
      return;
    }
    onRejectPayment(registration.id, notes);
    toast.success('Pembayaran ditolak dengan catatan');
    setTimeout(() => {
      onNavigate('admin-participants', event.id);
    }, 1000);
  };

  const getStatusBadge = () => {
    switch (registration.status) {
      case 'confirmed':
        return <Badge className="bg-green-500 hover:bg-green-600 text-white text-lg px-6 py-2">TERKONFIRMASI</Badge>;
      case 'pending':
        return <Badge className="bg-pink text-maroon text-lg px-6 py-2">MENUNGGU VERIFIKASI</Badge>;
      case 'cancelled':
        return <Badge variant="destructive" className="text-lg px-6 py-2">DIBATALKAN</Badge>;
      default:
        return <Badge variant="outline" className="text-lg px-6 py-2">{registration.status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen flex">
      <AdminSidebar 
        currentPage="admin-participants" 
        onNavigate={onNavigate}
        onLogout={onLogout}
      />
      
      <div className="flex-1 lg:ml-64">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => onNavigate('admin-participants', event.id)}
              className="mb-4 hover:bg-pink/20 text-maroon"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali ke Daftar Peserta
            </Button>
          </div>

          {/* Title Banner */}
          <div className="gradient-pink-warm rounded-playful p-6 mb-8 border-3 border-pink shadow-playful text-center">
            <h1 className="text-maroon">DETAIL PENDAFTARAN</h1>
            <p className="text-coklat font-open-sans mt-2">
              {event.nama}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Participant Info & Payment Proof */}
            <div className="space-y-6">
              {/* Participant Information */}
              <div className="card-playful p-6">
                <h3 className="text-maroon mb-6 text-center">INFORMASI PESERTA</h3>
                
                <div className="space-y-4">
                  <div className="bg-krem/30 rounded-playful p-4 border-2 border-pink-muda">
                    <div className="flex items-center gap-2 text-coklat mb-2">
                      <User className="w-4 h-4" />
                      <span className="text-sm">Nama Lengkap</span>
                    </div>
                    <p className="text-maroon font-open-sans">{registration.userName}</p>
                  </div>

                  <div className="bg-krem/30 rounded-playful p-4 border-2 border-pink-muda">
                    <div className="flex items-center gap-2 text-coklat mb-2">
                      <Mail className="w-4 h-4" />
                      <span className="text-sm">Email</span>
                    </div>
                    <p className="text-maroon font-open-sans">{registration.userEmail}</p>
                  </div>

                  <div className="bg-krem/30 rounded-playful p-4 border-2 border-pink-muda">
                    <div className="flex items-center gap-2 text-coklat mb-2">
                      <Phone className="w-4 h-4" />
                      <span className="text-sm">Nomor Telepon</span>
                    </div>
                    <p className="text-maroon font-open-sans">{registration.userPhone}</p>
                  </div>

                  <div className="bg-krem/30 rounded-playful p-4 border-2 border-pink-muda">
                    <div className="flex items-center gap-2 text-coklat mb-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">Tanggal Daftar</span>
                    </div>
                    <p className="text-maroon font-open-sans">{formatDate(registration.tanggalDaftar)}</p>
                  </div>

                  {registration.pembayaran && (
                    <>
                      <div className="bg-krem/30 rounded-playful p-4 border-2 border-pink-muda">
                        <div className="flex items-center gap-2 text-coklat mb-2">
                          <DollarSign className="w-4 h-4" />
                          <span className="text-sm">Jumlah Pembayaran</span>
                        </div>
                        <p className="text-maroon font-open-sans">{formatPrice(registration.pembayaran.jumlah)}</p>
                      </div>

                      <div className="bg-krem/30 rounded-playful p-4 border-2 border-pink-muda">
                        <div className="flex items-center gap-2 text-coklat mb-2">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">Tanggal Transfer</span>
                        </div>
                        <p className="text-maroon font-open-sans">{formatDate(registration.pembayaran.tanggalTransfer)}</p>
                      </div>
                    </>
                  )}

                  <div className="bg-krem/30 rounded-playful p-4 border-2 border-pink-muda">
                    <div className="flex items-center gap-2 text-coklat mb-2">
                      <span className="text-sm">ID Pendaftaran</span>
                    </div>
                    <p className="text-maroon font-mono font-open-sans">{registration.id}</p>
                  </div>
                </div>
              </div>

              {/* Payment Proof */}
              {registration.pembayaran?.bukti && (
                <div className="card-playful p-6">
                  <h3 className="text-maroon mb-6 text-center">FOTO BUKTI TRANSFER</h3>
                  <div className="bg-broken-white rounded-playful p-4 border-2 border-pink-muda">
                    <img 
                      src={registration.pembayaran.bukti}
                      alt="Bukti Transfer"
                      className="w-full h-auto object-contain rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => window.open(registration.pembayaran?.bukti, '_blank')}
                    />
                    <p className="text-center text-sm text-coklat font-open-sans mt-3">
                      Klik gambar untuk memperbesar
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Status & Actions */}
            <div className="space-y-6">
              {/* Status */}
              <div className="card-playful p-6">
                <h3 className="text-maroon mb-6 text-center">STATUS</h3>
                <div className="bg-broken-white rounded-playful p-6 border-2 border-pink-muda text-center">
                  {getStatusBadge()}
                </div>
              </div>

              {/* Notes/Actions */}
              <div className="card-playful p-6">
                <h3 className="text-maroon mb-6 text-center">CATATAN</h3>
                <div className="space-y-4">
                  <div className="bg-broken-white rounded-playful p-4 border-2 border-pink-muda">
                    <Label htmlFor="notes" className="text-maroon mb-2 block">
                      Tambahkan Catatan {registration.status === 'pending' && '(Wajib jika menolak)'}
                    </Label>
                    <Textarea
                      id="notes"
                      placeholder="Masukkan catatan untuk peserta..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="min-h-[150px] border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                      rows={6}
                    />
                  </div>

                  {registration.status === 'pending' && (
                    <div className="flex gap-3">
                      <Button
                        onClick={handleReject}
                        variant="outline"
                        className="flex-1 rounded-playful border-2 border-red-400 text-red-600 hover:bg-red-50"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        TOLAK
                      </Button>
                      <Button
                        onClick={handleConfirm}
                        className="flex-1 bg-green-600 text-white hover:bg-green-700 rounded-playful"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        KONFIRMASI
                      </Button>
                    </div>
                  )}

                  {registration.status === 'confirmed' && (
                    <div className="bg-green-50 rounded-playful p-4 border-2 border-green-300">
                      <p className="text-green-700 font-open-sans text-center">
                        <strong>✓ Pembayaran telah dikonfirmasi</strong>
                      </p>
                    </div>
                  )}

                  {registration.status === 'cancelled' && (
                    <div className="bg-red-50 rounded-playful p-4 border-2 border-red-300">
                      <p className="text-red-700 font-open-sans text-center">
                        <strong>✗ Pendaftaran telah dibatalkan</strong>
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Info */}
              <div className="card-playful p-6">
                <h3 className="text-maroon mb-4 text-center">INFORMASI EVENT</h3>
                <div className="bg-broken-white rounded-playful p-4 border-2 border-pink-muda space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-coklat">Nama Event:</span>
                    <span className="text-maroon font-open-sans">{event.nama}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-coklat">Kategori:</span>
                    <Badge className="bg-pink text-maroon">{event.kategori}</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-coklat">Tanggal Event:</span>
                    <span className="text-maroon font-open-sans">{formatDate(event.tanggal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-coklat">Tempat:</span>
                    <span className="text-maroon font-open-sans text-right">{event.tempat}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
