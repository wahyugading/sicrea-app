import { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  CheckCircle, 
  Clock, 
  XCircle, 
  DollarSign, 
  AlertCircle, 
  Info,
  MapPin,
  Camera,
  Lock,
  Settings,
  Ticket,
  Edit
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Alert, AlertDescription } from '../components/ui/alert';

export function UserProfilePage({ user, pendaftaran, refunds, onNavigate }) {
  const [currentView, setCurrentView] = useState('overview');
  const [editTab, setEditTab] = useState('data-pribadi');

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

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return <Badge className="bg-green-500 hover:bg-green-600 text-white">Terkonfirmasi</Badge>;
      case 'pending':
        return <Badge className="bg-pink text-maroon">Menunggu Verifikasi</Badge>;
      case 'completed':
        return <Badge className="bg-krem text-maroon border-2 border-pink">Selesai</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">Dibatalkan</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getRefundStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-500 hover:bg-green-600 text-white">Disetujui</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Ditolak</Badge>;
      case 'pending':
        return <Badge className="bg-pink text-maroon">Menunggu</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const pendingRegistrations = pendaftaran.filter(r => r.status === 'pending');
  const confirmedRegistrations = pendaftaran.filter(r => r.status === 'confirmed');
  const pendingRefunds = refunds.filter(r => r.status === 'pending');

  if (currentView === 'edit') {
    return (
      <div className="min-h-screen py-8 lg:py-12">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => setCurrentView('overview')}
              className="mb-4 hover:bg-pink/20"
            >
              ← Kembali ke Profil
            </Button>
            <h1 className="text-maroon">Edit Profil</h1>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar Navigation */}
            <aside className="lg:w-64 shrink-0">
              <div className="card-playful p-1 sticky top-24">
                <nav className="space-y-1">
                  <button
                    onClick={() => setEditTab('data-pribadi')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-playful transition-all ${
                      editTab === 'data-pribadi'
                        ? 'bg-pink text-maroon shadow-playful'
                        : 'hover:bg-pink-muda/50 text-maroon'
                    }`}
                  >
                    <User className="w-5 h-5" />
                    <span className="font-open-sans">Data Pribadi</span>
                  </button>
                  <button
                    onClick={() => setEditTab('akun')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-playful transition-all ${
                      editTab === 'akun'
                        ? 'bg-pink text-maroon shadow-playful'
                        : 'hover:bg-pink-muda/50 text-maroon'
                    }`}
                  >
                    <Lock className="w-5 h-5" />
                    <span className="font-open-sans">Akun</span>
                  </button>
                  <button
                    onClick={() => setEditTab('pengaturan')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-playful transition-all ${
                      editTab === 'pengaturan'
                        ? 'bg-pink text-maroon shadow-playful'
                        : 'hover:bg-pink-muda/50 text-maroon'
                    }`}
                  >
                    <Settings className="w-5 h-5" />
                    <span className="font-open-sans">Pengaturan</span>
                  </button>
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              <div className="card-playful p-6 lg:p-8">
                {editTab === 'data-pribadi' && (
                  <div className="space-y-6">
                    {/* Profile Picture */}
                    <div className="flex flex-col items-center gap-4 pb-6 border-b-2 border-pink-muda">
                      <div className="relative">
                        <div className="w-32 h-32 rounded-full gradient-pink-warm flex items-center justify-center shadow-playful">
                          <User className="w-16 h-16 text-maroon" />
                        </div>
                        <button className="absolute bottom-0 right-0 bg-maroon text-white p-2 rounded-full shadow-playful-lg hover:scale-110 transition-transform">
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>
                      <Button className="btn-playful">
                        UBAH FOTO
                      </Button>
                    </div>

                    {/* Form Fields */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-maroon">Name</Label>
                        <Input 
                          id="name" 
                          defaultValue={user.nama}
                          className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-maroon">Email</Label>
                        <Input 
                          id="email" 
                          type="email"
                          defaultValue={user.email}
                          className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                          disabled
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="tanggalLahir" className="text-maroon">Tanggal Lahir</Label>
                        <Input 
                          id="tanggalLahir" 
                          type="date"
                          defaultValue={user.tanggalLahir}
                          className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="noTelepon" className="text-maroon">Nomor telepon</Label>
                        <Input 
                          id="noTelepon" 
                          type="tel"
                          defaultValue={user.noTelepon}
                          className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="provinsi" className="text-maroon">Provinsi</Label>
                        <Input 
                          id="provinsi" 
                          defaultValue={user.alamat.provinsi}
                          className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="kabupaten" className="text-maroon">Kabupaten/Kota</Label>
                        <Input 
                          id="kabupaten" 
                          defaultValue={user.alamat.kabupaten}
                          className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                      <Button 
                        variant="outline" 
                        onClick={() => setCurrentView('overview')}
                        className="rounded-playful border-2 border-pink hover:bg-pink-muda/50"
                      >
                        Batal
                      </Button>
                      <Button className="btn-playful">
                        Simpan Perubahan
                      </Button>
                    </div>
                  </div>
                )}

                {editTab === 'akun' && (
                  <div className="space-y-8">
                    {/* Change Email Section */}
                    <div className="p-6 rounded-playful bg-krem/50 border-2 border-pink-muda space-y-4">
                      <h3 className="text-maroon">Ubah Email</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="newEmail" className="text-maroon">Email Baru</Label>
                          <Input 
                            id="newEmail" 
                            type="email"
                            placeholder="email@example.com"
                            className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                          />
                        </div>
                        <Button className="bg-maroon text-white hover:bg-maroon/90 rounded-playful px-8">
                          UBAH EMAIL
                        </Button>
                      </div>
                    </div>

                    {/* Change Password Section */}
                    <div className="p-6 rounded-playful bg-krem/50 border-2 border-pink-muda space-y-4">
                      <h3 className="text-maroon">Ubah Password</h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="newPassword" className="text-maroon">Password Baru</Label>
                          <Input 
                            id="newPassword" 
                            type="password"
                            placeholder="Masukkan password baru"
                            className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirmPassword" className="text-maroon">Konfirmasi Password Baru</Label>
                          <Input 
                            id="confirmPassword" 
                            type="password"
                            placeholder="Konfirmasi password baru"
                            className="border-2 border-pink-muda focus:border-pink rounded-playful bg-white"
                          />
                        </div>
                        <Button className="bg-maroon text-white hover:bg-maroon/90 rounded-playful px-8">
                          Simpan Password
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {editTab === 'pengaturan' && (
                  <div className="space-y-6">
                    <div className="text-center py-12">
                      <Settings className="w-16 h-16 text-pink mx-auto mb-4" />
                      <h3 className="text-maroon mb-2">Pengaturan Tambahan</h3>
                      <p className="text-coklat">
                        Fitur pengaturan notifikasi dan preferensi akan segera hadir
                      </p>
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

  return (
    <div className="min-h-screen py-8 lg:py-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <h1 className="text-maroon mb-6">Profil Saya</h1>

        {/* Notification Bars */}
        <div className="space-y-3 mb-6">
          {pendingRegistrations.length > 0 && (
            <div className="gradient-pink-warm rounded-playful p-4 border-2 border-pink shadow-playful">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-maroon shrink-0" />
                <p className="text-maroon font-open-sans">
                  <strong>NOTIFIKASI STATUS PENDAFTARAN:</strong> Anda memiliki {pendingRegistrations.length} pendaftaran yang menunggu verifikasi. Admin akan segera memverifikasi pembayaran Anda.
                </p>
              </div>
            </div>
          )}
          
          {pendingRefunds.length > 0 && (
            <div className="gradient-krem-pink rounded-playful p-4 border-2 border-pink-muda shadow-playful">
              <div className="flex items-center gap-3">
                <Info className="w-5 h-5 text-maroon shrink-0" />
                <p className="text-maroon font-open-sans">
                  <strong>NOTIFIKASI STATUS REFUND:</strong> Anda memiliki {pendingRefunds.length} pengajuan refund yang sedang diproses. Estimasi 1-3 hari kerja.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-6 mb-8">
          {/* Left: Profile Information */}
          <div className="lg:col-span-4">
            <div className="card-playful p-6 h-full">
              <h3 className="text-maroon mb-6 text-center">INFORMASI PROFIL</h3>
              
              <div className="flex justify-center mb-6">
                <div className="w-32 h-32 rounded-full gradient-pink-warm flex items-center justify-center shadow-playful-lg animate-float-slow">
                  <User className="w-16 h-16 text-maroon" />
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-krem/30 rounded-playful p-3 border-2 border-pink-muda">
                  <p className="text-sm text-coklat mb-1">Nama Lengkap</p>
                  <p className="text-maroon">{user.nama}</p>
                </div>

                <div className="bg-krem/30 rounded-playful p-3 border-2 border-pink-muda">
                  <div className="flex items-center gap-2 text-sm text-coklat mb-1">
                    <Mail className="w-4 h-4" />
                    <span>Email</span>
                  </div>
                  <p className="text-maroon">{user.email}</p>
                </div>

                <div className="bg-krem/30 rounded-playful p-3 border-2 border-pink-muda">
                  <div className="flex items-center gap-2 text-sm text-coklat mb-1">
                    <Phone className="w-4 h-4" />
                    <span>Telepon</span>
                  </div>
                  <p className="text-maroon">{user.noTelepon}</p>
                </div>

                <div className="bg-krem/30 rounded-playful p-3 border-2 border-pink-muda">
                  <div className="flex items-center gap-2 text-sm text-coklat mb-1">
                    <MapPin className="w-4 h-4" />
                    <span>Lokasi</span>
                  </div>
                  <p className="text-maroon">{user.alamat.kabupaten}, {user.alamat.provinsi}</p>
                </div>
              </div>

              <Button 
                onClick={() => setCurrentView('edit')}
                className="btn-playful w-full"
              >
                <Edit className="w-4 h-4 mr-2" />
                EDIT PROFIL
              </Button>
            </div>
          </div>

          {/* Right: Activity History */}
          <div className="lg:col-span-8">
            <div className="card-playful p-6">
              <h3 className="text-maroon mb-6">RIWAYAT AKTIVITAS</h3>

              <Tabs defaultValue="pendaftaran" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-krem/50 p-1 rounded-playful mb-6">
                  <TabsTrigger 
                    value="pendaftaran"
                    className="rounded-playful data-[state=active]:bg-pink data-[state=active]:text-maroon data-[state=active]:shadow-playful"
                  >
                    PENDAFTARAN
                  </TabsTrigger>
                  <TabsTrigger 
                    value="refund"
                    className="rounded-playful data-[state=active]:bg-pink data-[state=active]:text-maroon data-[state=active]:shadow-playful"
                  >
                    REFUND
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="pendaftaran" className="mt-0">
                  <div className="bg-broken-white rounded-playful p-4 border-2 border-pink-muda">
                    <h4 className="text-maroon mb-4 text-center">TABEL INFORMASI</h4>
                    
                    {pendaftaran.length > 0 ? (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="border-pink-muda">
                              <TableHead className="text-maroon">Event</TableHead>
                              <TableHead className="text-maroon">Tanggal</TableHead>
                              <TableHead className="text-maroon">Total</TableHead>
                              <TableHead className="text-maroon">Status</TableHead>
                              <TableHead className="text-maroon text-right">Aksi</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {pendaftaran.map((registration) => (
                              <TableRow key={registration.id} className="border-pink-muda/50">
                                <TableCell>
                                  <p className="font-open-sans text-maroon">{registration.eventNama}</p>
                                  <p className="text-xs text-coklat">ID: {registration.id}</p>
                                </TableCell>
                                <TableCell className="text-maroon">
                                  {formatDate(registration.tanggalDaftar)}
                                </TableCell>
                                <TableCell className="text-maroon">
                                  {formatPrice(registration.pembayaran?.jumlah || 0)}
                                </TableCell>
                                <TableCell>
                                  {getStatusBadge(registration.status)}
                                </TableCell>
                                <TableCell className="text-right">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => onNavigate('event-ticket', registration.id)}
                                    className="hover:bg-pink-muda/50 text-maroon"
                                  >
                                    Lihat Tiket
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Calendar className="w-12 h-12 text-pink mx-auto mb-3" />
                        <p className="text-coklat">Belum ada pendaftaran</p>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="refund" className="mt-0">
                  <div className="bg-broken-white rounded-playful p-4 border-2 border-pink-muda">
                    <h4 className="text-maroon mb-4 text-center">TABEL INFORMASI</h4>
                    
                    {refunds.length > 0 ? (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="border-pink-muda">
                              <TableHead className="text-maroon">Event</TableHead>
                              <TableHead className="text-maroon">No. Rekening</TableHead>
                              <TableHead className="text-maroon">Jumlah</TableHead>
                              <TableHead className="text-maroon">Tanggal</TableHead>
                              <TableHead className="text-maroon">Status</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {refunds.map((refund) => (
                              <TableRow key={refund.id} className="border-pink-muda/50">
                                <TableCell>
                                  <p className="font-open-sans text-maroon">{refund.eventNama}</p>
                                  <p className="text-xs text-coklat">ID: {refund.id}</p>
                                </TableCell>
                                <TableCell className="font-mono text-maroon text-sm">
                                  {refund.noRekening}
                                </TableCell>
                                <TableCell className="text-maroon">
                                  {formatPrice(refund.jumlah)}
                                </TableCell>
                                <TableCell className="text-maroon">
                                  {formatDate(refund.tanggalPengajuan)}
                                </TableCell>
                                <TableCell>
                                  {getRefundStatusBadge(refund.status)}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <DollarSign className="w-12 h-12 text-pink mx-auto mb-3" />
                        <p className="text-coklat">Belum ada refund</p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>

        {/* Bottom: Event Tickets */}
        <div>
          <h2 className="text-maroon mb-4">TIKET EVENT</h2>
          <p className="text-coklat mb-6 font-open-sans">
            Tiket Anda untuk event yang telah dikonfirmasi
          </p>

          {confirmedRegistrations.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {confirmedRegistrations.map((registration) => (
                <div 
                  key={registration.id}
                  className="card-playful p-6 hover-lift cursor-pointer"
                  onClick={() => onNavigate('event-ticket', registration.id)}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-pink flex items-center justify-center shrink-0">
                      <Ticket className="w-6 h-6 text-maroon" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-maroon mb-1">{registration.eventNama}</h4>
                      <p className="text-xs text-coklat">ID: {registration.id}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-coklat">Tanggal Daftar:</span>
                      <span className="text-maroon">{formatDate(registration.tanggalDaftar)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-coklat">Total:</span>
                      <span className="text-maroon">{formatPrice(registration.pembayaran?.jumlah || 0)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-coklat">Status:</span>
                      {getStatusBadge(registration.status)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card-playful p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-pink-muda flex items-center justify-center mx-auto mb-4">
                <Ticket className="w-10 h-10 text-pink" />
              </div>
              <h3 className="text-maroon mb-2">Belum Ada Tiket</h3>
              <p className="text-coklat mb-6">
                Daftar event dan dapatkan tiket konfirmasi Anda
              </p>
              <Button onClick={() => onNavigate('events')} className="btn-playful">
                Lihat Event Tersedia
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
