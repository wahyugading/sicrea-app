import { useState } from 'react';
import { ArrowLeft, Calendar, DollarSign, MapPin, Clock, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Table, TableBody, TableCell, TableRow } from '../components/ui/table';
import { toast } from 'sonner@2.0.3';

export function RefundRequestPage({ event, registration, onNavigate }) {
  const [formData, setFormData] = useState({
    namaLengkap: registration.userName || '',
    nomorTelepon: registration.userPhone || '',
    atasNamaRekening: '',
    nomorRekening: '',
    alasan: ''
  });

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

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validasi
    if (!formData.namaLengkap || !formData.nomorTelepon || !formData.atasNamaRekening || !formData.nomorRekening) {
      toast.error('Mohon lengkapi semua field yang diperlukan');
      return;
    }

    // Simulasi pengajuan refund
    toast.success('Pengajuan refund berhasil dikirim!');
    setTimeout(() => {
      onNavigate('profile');
    }, 1500);
  };

  const biayaAdmin = registration.pembayaran?.jumlah ? registration.pembayaran.jumlah * 0.1 : 0;
  const totalRefund = registration.pembayaran?.jumlah ? registration.pembayaran.jumlah - biayaAdmin : 0;

  return (
    <div className="min-h-screen py-8 lg:py-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('event-ticket', registration.id)}
            className="mb-4 hover:bg-pink/20 text-maroon"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali
          </Button>
        </div>

        {/* Title Banner */}
        <div className="gradient-pink-warm rounded-playful p-6 mb-8 border-3 border-pink shadow-playful text-center">
          <h1 className="text-maroon">STEP PENGAJUAN REFUND</h1>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Column - Form */}
          <div className="lg:col-span-5">
            <div className="card-playful p-6 lg:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="namaLengkap" className="text-maroon">
                    Nama Lengkap
                  </Label>
                  <Input
                    id="namaLengkap"
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    value={formData.namaLengkap}
                    onChange={handleInputChange}
                    className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nomorTelepon" className="text-maroon">
                    Nomor Telepon
                  </Label>
                  <Input
                    id="nomorTelepon"
                    type="tel"
                    placeholder="Masukkan nomor telepon"
                    value={formData.nomorTelepon}
                    onChange={handleInputChange}
                    className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="atasNamaRekening" className="text-maroon">
                    Atas Nama Rekening
                  </Label>
                  <Input
                    id="atasNamaRekening"
                    type="text"
                    placeholder="Nama sesuai rekening bank"
                    value={formData.atasNamaRekening}
                    onChange={handleInputChange}
                    className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="nomorRekening" className="text-maroon">
                    Nomor Rekening
                  </Label>
                  <Input
                    id="nomorRekening"
                    type="text"
                    placeholder="Nomor rekening bank"
                    value={formData.nomorRekening}
                    onChange={handleInputChange}
                    className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white font-mono"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="alasan" className="text-maroon">
                    Alasan Refund (Opsional)
                  </Label>
                  <Textarea
                    id="alasan"
                    placeholder="Jelaskan alasan pengajuan refund..."
                    value={formData.alasan}
                    onChange={handleInputChange}
                    className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white min-h-[100px]"
                    rows={4}
                  />
                </div>

                {/* Info Box */}
                <div className="bg-krem/50 rounded-playful p-4 border-2 border-pink-muda">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-maroon shrink-0 mt-0.5" />
                    <div className="text-sm font-open-sans text-coklat space-y-1">
                      <p><strong className="text-maroon">Estimasi Refund:</strong></p>
                      <p>Total Pembayaran: {formatPrice(registration.pembayaran?.jumlah || 0)}</p>
                      <p>Biaya Admin (10%): {formatPrice(biayaAdmin)}</p>
                      <p className="text-maroon">
                        <strong>Yang Anda Terima: {formatPrice(totalRefund)}</strong>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onNavigate('event-ticket', registration.id)}
                    className="flex-1 rounded-playful border-2 border-pink hover:bg-pink-muda/50 text-maroon"
                  >
                    BATAL
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-maroon text-white hover:bg-maroon/90 rounded-playful"
                  >
                    SUBMIT
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column - Event Summary */}
          <div className="lg:col-span-7">
            <div className="card-playful p-6 lg:p-8 h-full">
              <h2 className="text-maroon mb-6 text-center">RINGKASAN EVENT</h2>

              {/* Event Image */}
              <div className="mb-6 rounded-playful overflow-hidden border-3 border-pink-muda">
                <img 
                  src={event.image} 
                  alt={event.nama}
                  className="w-full h-48 object-cover"
                />
              </div>

              {/* Event Title */}
              <h3 className="text-maroon mb-6 text-center">{event.nama}</h3>

              {/* Table Information */}
              <div className="bg-broken-white rounded-playful p-6 border-2 border-pink-muda">
                <h4 className="text-maroon mb-4 text-center">TABEL INFORMASI</h4>
                
                <Table>
                  <TableBody>
                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>Tanggal Event</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-maroon font-open-sans">
                        {formatDate(event.tanggal)}
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>Waktu</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-maroon font-open-sans">
                        {event.waktu}
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>Tempat</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-maroon font-open-sans">
                        {event.tempat}
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          <span>Harga Event</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-maroon font-open-sans">
                        {event.harga === 0 ? 'GRATIS' : formatPrice(event.harga)}
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        ID Pendaftaran
                      </TableCell>
                      <TableCell className="text-right text-maroon font-mono font-open-sans">
                        {registration.id}
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        Tanggal Daftar
                      </TableCell>
                      <TableCell className="text-right text-maroon font-open-sans">
                        {formatDate(registration.tanggalDaftar)}
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        Total Pembayaran
                      </TableCell>
                      <TableCell className="text-right text-maroon font-open-sans">
                        {formatPrice(registration.pembayaran?.jumlah || 0)}
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        Biaya Admin (10%)
                      </TableCell>
                      <TableCell className="text-right text-maroon font-open-sans">
                        -{formatPrice(biayaAdmin)}
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-t-2 border-pink">
                      <TableCell className="font-open-sans text-maroon">
                        <strong>Estimasi Refund</strong>
                      </TableCell>
                      <TableCell className="text-right text-maroon font-open-sans">
                        <strong className="text-lg">{formatPrice(totalRefund)}</strong>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>

              {/* Additional Info */}
              <div className="mt-6 p-4 bg-pink-muda/50 rounded-playful border-2 border-pink">
                <p className="text-maroon text-sm font-open-sans text-center">
                  <strong>Catatan:</strong> Proses refund akan diverifikasi dalam 1-3 hari kerja. 
                  Dana akan ditransfer ke rekening yang Anda daftarkan setelah disetujui.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
