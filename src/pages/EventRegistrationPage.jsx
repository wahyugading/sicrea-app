import { useState } from 'react';
import { User, Mail, Phone, Upload, CheckCircle, CreditCard, FileText, ArrowRight, Bell, Calendar, MapPin, Clock, DollarSign } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Table, TableBody, TableCell, TableRow } from '../components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';

export function EventRegistrationPage({ event, currentUser, onNavigate }) {
  const [step, setStep] = useState('form');
  const [registrationType, setRegistrationType] = useState('pribadi');
  const [paket, setPaket] = useState('regular');
  const [formData, setFormData] = useState({
    name: currentUser?.nama || '',
    email: currentUser?.email || '',
    phone: currentUser?.noTelepon || ''
  });
  const [paymentProof, setPaymentProof] = useState(null);

  // Update form data when registration type changes
  const handleRegistrationTypeChange = (type) => {
    setRegistrationType(type);
    if (type === 'pribadi' && currentUser) {
      setFormData({
        name: currentUser.nama,
        email: currentUser.email,
        phone: currentUser.noTelepon
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phone: ''
      });
    }
  };

  const formatPrice = (price) => {
    if (price === 0) return 'GRATIS';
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

  const getPaketPrice = (basePaket) => {
    switch (basePaket) {
      case 'early-bird':
        return event.harga * 0.8; // 20% discount
      case 'vip':
        return event.harga * 1.5; // 50% more expensive
      default:
        return event.harga;
    }
  };

  const selectedPrice = getPaketPrice(paket);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (event.harga === 0) {
      setStep('confirmation');
    } else {
      setStep('payment');
    }
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setStep('confirmation');
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPaymentProof(e.target.files[0]);
    }
  };

  const progressValue = step === 'form' ? 33 : step === 'payment' ? 66 : 100;

  return (
    <div className="min-h-screen py-8 lg:py-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => onNavigate('event-detail', event.id)}
            className="mb-4 hover:bg-pink/20 text-maroon"
          >
            ← Kembali ke Detail Event
          </Button>
        </div>

        {/* Title Banner */}
        <div className="gradient-pink-warm rounded-playful p-6 mb-8 border-3 border-pink shadow-playful text-center">
          <h1 className="text-maroon">STEP PENDAFTARAN</h1>
          <div className="mt-4">
            <Progress value={progressValue} className="h-3 bg-krem" />
            <p className="text-maroon text-sm mt-2 font-open-sans">
              Langkah {step === 'form' ? '1' : step === 'payment' ? '2' : '3'} dari {event.harga === 0 ? '2' : '3'}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-7">
            {/* Step 1: Form */}
            {step === 'form' && (
              <div className="card-playful p-6 lg:p-8">
                {/* Registration Type Tabs */}
                <div className="flex gap-3 mb-6">
                  <button
                    type="button"
                    onClick={() => handleRegistrationTypeChange('pribadi')}
                    className={`flex-1 px-6 py-3 rounded-playful transition-all font-open-sans ${
                      registrationType === 'pribadi'
                        ? 'bg-maroon text-white shadow-playful'
                        : 'bg-krem text-maroon hover:bg-pink-muda border-2 border-pink-muda'
                    }`}
                  >
                    PRIBADI
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRegistrationTypeChange('orang-lain')}
                    className={`flex-1 px-6 py-3 rounded-playful transition-all font-open-sans ${
                      registrationType === 'orang-lain'
                        ? 'bg-maroon text-white shadow-playful'
                        : 'bg-krem text-maroon hover:bg-pink-muda border-2 border-pink-muda'
                    }`}
                  >
                    ORANG LAIN
                  </button>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-maroon">
                      Nama Lengkap
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Masukkan nama lengkap"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                      required
                      disabled={registrationType === 'pribadi'}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-maroon">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="nama@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                      required
                      disabled={registrationType === 'pribadi'}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-maroon">
                      Nomor Telepon
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="08xxxxxxxxxx"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                      required
                      disabled={registrationType === 'pribadi'}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="paket" className="text-maroon">
                      Pilih Paket
                    </Label>
                    <Select value={paket} onValueChange={(value) => setPaket(value)}>
                      <SelectTrigger className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white">
                        <SelectValue placeholder="Pilih paket" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="regular">Regular - {formatPrice(event.harga)}</SelectItem>
                        <SelectItem value="early-bird">Early Bird - {formatPrice(event.harga * 0.8)} (Diskon 20%)</SelectItem>
                        <SelectItem value="vip">VIP - {formatPrice(event.harga * 1.5)} (Termasuk sertifikat & merchandise)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {registrationType === 'pribadi' && (
                    <div className="bg-krem/50 rounded-playful p-4 border-2 border-pink-muda">
                      <p className="text-maroon text-sm font-open-sans">
                        <strong>Info:</strong> Data di atas diambil dari profil Anda. Untuk mengubah data, silakan edit profil Anda terlebih dahulu.
                      </p>
                    </div>
                  )}

                  <div className="pt-4 flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => onNavigate('event-detail', event.id)}
                      className="flex-1 rounded-playful border-2 border-pink hover:bg-pink-muda/50 text-maroon"
                    >
                      BATAL
                    </Button>
                    <Button type="submit" className="flex-1 btn-playful">
                      LANJUTKAN
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 'payment' && (
              <div className="card-playful p-6 lg:p-8">
                <h3 className="text-maroon mb-6 text-center">INFORMASI PEMBAYARAN</h3>
                
                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <div className="bg-krem/50 rounded-playful p-6 border-2 border-pink-muda">
                    <h4 className="text-maroon mb-4">Detail Transfer</h4>
                    <div className="space-y-3 font-open-sans">
                      <div className="flex justify-between">
                        <span className="text-coklat">Bank</span>
                        <span className="text-maroon">BCA</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-coklat">No. Rekening</span>
                        <span className="text-maroon font-mono">1234567890</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-coklat">Atas Nama</span>
                        <span className="text-maroon">Kreasi Hangat</span>
                      </div>
                      <div className="border-t-2 border-pink-muda my-3"></div>
                      <div className="flex justify-between">
                        <span className="text-coklat">Total Transfer</span>
                        <span className="text-maroon">{formatPrice(selectedPrice)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="payment-proof" className="text-maroon">
                      Upload Bukti Pembayaran
                    </Label>
                    <div className="border-2 border-dashed border-pink-muda rounded-playful p-8 text-center hover:border-pink transition-colors bg-white">
                      <input
                        id="payment-proof"
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        required
                      />
                      <label htmlFor="payment-proof" className="cursor-pointer">
                        <Upload className="w-12 h-12 mx-auto mb-3 text-pink" />
                        {paymentProof ? (
                          <div>
                            <p className="text-maroon mb-1">{paymentProof.name}</p>
                            <p className="text-sm text-coklat font-open-sans">
                              Klik untuk mengganti file
                            </p>
                          </div>
                        ) : (
                          <div>
                            <p className="text-maroon mb-1">Klik untuk upload</p>
                            <p className="text-sm text-coklat font-open-sans">
                              Format: JPG, PNG (Max 5MB)
                            </p>
                          </div>
                        )}
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep('form')}
                      className="flex-1 rounded-playful border-2 border-pink hover:bg-pink-muda/50 text-maroon"
                    >
                      BATAL
                    </Button>
                    <Button type="submit" className="flex-1 btn-playful">
                      LANJUTKAN
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 'confirmation' && (
              <div className="card-playful p-8 text-center">
                <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-16 h-16 text-green-600" />
                </div>
                <h2 className="text-maroon mb-3">Pendaftaran Berhasil!</h2>
                <p className="text-coklat mb-6 font-open-sans">
                  Terima kasih telah mendaftar. {event.harga === 0 
                    ? 'Pendaftaran Anda telah dikonfirmasi.' 
                    : 'Kami akan memverifikasi pembayaran Anda dalam 1x24 jam.'}
                </p>

                {event.harga > 0 && (
                  <div className="mb-6 p-4 bg-pink-muda/50 rounded-playful border-2 border-pink text-left">
                    <div className="flex items-start gap-2">
                      <Bell className="h-5 w-5 text-maroon shrink-0 mt-0.5" />
                      <div className="font-open-sans text-maroon">
                        <p className="mb-2">
                          <strong>Notifikasi otomatis telah dikirim ke admin</strong> untuk memverifikasi pembayaran Anda.
                        </p>
                        <p className="text-sm">
                          Anda akan menerima email konfirmasi setelah pembayaran diverifikasi.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="outline"
                    onClick={() => onNavigate('profile')}
                    className="flex-1 rounded-playful border-2 border-pink hover:bg-pink-muda/50 text-maroon"
                  >
                    Lihat Riwayat
                  </Button>
                  <Button
                    onClick={() => onNavigate('events')}
                    className="flex-1 btn-playful"
                  >
                    Kembali ke Events
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar - Event Summary */}
          <div className="lg:col-span-5">
            <div className="card-playful p-6 lg:p-8 sticky top-24">
              <h3 className="text-maroon mb-6 text-center">RINGKASAN EVENT</h3>

              {/* Event Image */}
              <div className="mb-6 rounded-playful overflow-hidden border-3 border-pink-muda">
                <img 
                  src={event.image} 
                  alt={event.nama}
                  className="w-full h-48 object-cover"
                />
              </div>

              {/* Event Title */}
              <h4 className="text-maroon mb-6 text-center">{event.nama}</h4>

              {/* Table Information */}
              <div className="bg-broken-white rounded-playful p-6 border-2 border-pink-muda">
                <h4 className="text-maroon mb-4 text-center">TABEL INFORMASI</h4>
                
                <Table>
                  <TableBody>
                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>Tanggal</span>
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
                      <TableCell className="text-right text-maroon font-open-sans text-sm">
                        {event.tempat}
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        Kategori
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge className="bg-pink text-maroon">{event.kategori}</Badge>
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        Paket Dipilih
                      </TableCell>
                      <TableCell className="text-right text-maroon font-open-sans">
                        {paket === 'regular' ? 'Regular' : paket === 'vip' ? 'VIP' : 'Early Bird'}
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-pink-muda/50">
                      <TableCell className="font-open-sans text-maroon">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          <span>Harga</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-maroon font-open-sans">
                        {formatPrice(selectedPrice)}
                      </TableCell>
                    </TableRow>

                    <TableRow className="border-t-2 border-pink">
                      <TableCell className="font-open-sans text-maroon">
                        <strong>Total</strong>
                      </TableCell>
                      <TableCell className="text-right text-maroon font-open-sans">
                        <strong className="text-lg">{formatPrice(selectedPrice)}</strong>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
