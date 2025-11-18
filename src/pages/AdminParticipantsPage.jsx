import { ChevronLeft, Download, CheckCircle, Eye, FileText, XCircle, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { AdminSidebar } from '../components/AdminSidebar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../components/ui/dialog';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

export function AdminParticipantsPage({
  event,
  pendaftaran,
  onNavigate,
  onLogout,
  onConfirmPayment
}) {
  const [selectedProof, setSelectedProof] = useState(null);
  const [confirmingRegistration, setConfirmingRegistration] = useState(null);

  const eventRegistrations = pendaftaran.filter(r => r.eventId === event.id);

  const handleConfirmClick = (registration) => {
    setConfirmingRegistration(registration);
  };

  const handleConfirmPayment = () => {
    if (confirmingRegistration) {
      onConfirmPayment(confirmingRegistration.id);
      toast.success('Pembayaran berhasil dikonfirmasi! Notifikasi otomatis telah dikirim ke user.');
      setConfirmingRegistration(null);
    }
  };

  const handleRejectPayment = () => {
    if (confirmingRegistration) {
      toast.info('Pembayaran ditolak. Notifikasi telah dikirim ke user.');
      setConfirmingRegistration(null);
    }
  };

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

  const handleExportCSV = () => {
    const csvContent = [
      ['Nama', 'Email', 'Telepon', 'Tanggal Daftar', 'Status', 'Total'],
      ...eventRegistrations.map(reg => [
        reg.userName,
        reg.userEmail,
        reg.userPhone,
        reg.tanggalDaftar,
        reg.status,
        (reg.pembayaran?.jumlah || 0).toString()
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `peserta-${event.nama.replace(/\s+/g, '-').toLowerCase()}.csv`;
    a.click();
  };

  const stats = {
    total: eventRegistrations.length,
    confirmed: eventRegistrations.filter(r => r.status === 'confirmed').length,
    pending: eventRegistrations.filter(r => r.status === 'pending').length,
    revenue: eventRegistrations
      .filter(r => r.status === 'confirmed')
      .reduce((sum, r) => sum + (r.pembayaran?.jumlah || 0), 0)
  };

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar currentPage="admin-events" onNavigate={onNavigate} onLogout={onLogout} />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={() => onNavigate('admin-events')}
              className="mb-4"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Kembali ke Kelola Event
            </Button>

            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl mb-2">{event.nama}</h1>
                <p className="text-muted-foreground">
                  Kelola peserta yang mendaftar untuk event ini
                </p>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleExportCSV} variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  Ekspor Data (CSV)
                </Button>
                <Button onClick={() => onNavigate('admin-reports')} variant="secondary">
                  <FileText className="w-4 h-4 mr-2" />
                  Laporan Lengkap
                </Button>
              </div>
            </div>
          </div>

          {/* Alert for Pending Registrations */}
          {stats.pending > 0 && (
            <Alert className="mb-6 border-yellow-200 bg-yellow-50">
              <AlertCircle className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                Terdapat <strong>{stats.pending} pendaftaran</strong> yang menunggu konfirmasi pembayaran. 
                Mohon verifikasi bukti pembayaran dan konfirmasi segera.
              </AlertDescription>
            </Alert>
          )}

          {/* Stats Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-1">Total Peserta</p>
                <p className="text-2xl font-semibold">{stats.total}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-1">Terkonfirmasi</p>
                <p className="text-2xl font-semibold text-green-600">{stats.confirmed}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-1">Pending</p>
                <p className="text-2xl font-semibold text-yellow-600">{stats.pending}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-1">Total Pendapatan</p>
                <p className="text-2xl font-semibold text-primary">{formatPrice(stats.revenue)}</p>
              </CardContent>
            </Card>
          </div>

          {/* Participants Table */}
          <Card>
            <CardHeader>
              <CardTitle>Daftar Peserta</CardTitle>
            </CardHeader>
            <CardContent>
              {eventRegistrations.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nama Peserta</TableHead>
                        <TableHead>Kontak</TableHead>
                        <TableHead>Tanggal Daftar</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Bukti Bayar</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {eventRegistrations.map((registration) => (
                        <TableRow key={registration.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{registration.userName}</p>
                              <p className="text-sm text-muted-foreground">
                                ID: {registration.id}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              <p>{registration.userEmail}</p>
                              <p className="text-muted-foreground">{registration.userPhone}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">
                              {formatDate(registration.tanggalDaftar)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium text-primary">
                              {formatPrice(registration.pembayaran?.jumlah || 0)}
                            </span>
                          </TableCell>
                          <TableCell>
                            {registration.pembayaran?.bukti ? (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setSelectedProof(registration.pembayaran?.bukti || null)}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                Lihat
                              </Button>
                            ) : (
                              <span className="text-sm text-muted-foreground">-</span>
                            )}
                          </TableCell>
                          <TableCell>
                            {registration.status === 'confirmed' ? (
                              <Badge className="bg-green-500 hover:bg-green-600">
                                Terkonfirmasi
                              </Badge>
                            ) : (
                              <Badge variant="secondary">Pending</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex gap-2 justify-end">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => onNavigate('admin-registration-detail', registration.id)}
                                className="hover:bg-pink-muda/50 text-maroon"
                              >
                                Detail
                              </Button>
                              {registration.status === 'pending' && (
                                <Button
                                  size="sm"
                                  onClick={() => handleConfirmClick(registration)}
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Konfirmasi
                                </Button>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="bg-gradient-to-br from-orange-50 to-amber-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-orange-100">
                    <FileText className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-xl mb-2">Belum ada peserta</h3>
                  <p className="text-muted-foreground">
                    Belum ada yang mendaftar untuk event ini
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Payment Proof Dialog */}
      <Dialog open={!!selectedProof} onOpenChange={() => setSelectedProof(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Bukti Pembayaran</DialogTitle>
          </DialogHeader>
          {selectedProof && (
            <div className="rounded-lg overflow-hidden">
              <ImageWithFallback
                src={selectedProof}
                alt="Bukti Pembayaran"
                className="w-full h-auto"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <Dialog open={!!confirmingRegistration} onOpenChange={() => setConfirmingRegistration(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Konfirmasi Pembayaran</DialogTitle>
          </DialogHeader>
          {confirmingRegistration && (
            <div className="space-y-4">
              <Alert className="border-blue-200 bg-blue-50">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-800">
                  Setelah Anda mengkonfirmasi, sistem akan otomatis mengirim notifikasi ke email user 
                  dan mengupdate status pendaftaran menjadi "Terkonfirmasi".
                </AlertDescription>
              </Alert>

              <div className="bg-muted p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Nama Peserta:</span>
                  <span className="font-medium">{confirmingRegistration.userName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">{confirmingRegistration.userEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Event:</span>
                  <span className="font-medium">{confirmingRegistration.eventNama}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Jumlah:</span>
                  <span className="font-medium text-primary">
                    {formatPrice(confirmingRegistration.pembayaran?.jumlah || 0)}
                  </span>
                </div>
              </div>

              {confirmingRegistration.pembayaran?.bukti && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Bukti Pembayaran:</p>
                  <div className="rounded-lg overflow-hidden border">
                    <ImageWithFallback
                      src={confirmingRegistration.pembayaran.bukti}
                      alt="Bukti Pembayaran"
                      className="w-full h-auto max-h-64 object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setConfirmingRegistration(null)}
            >
              Batal
            </Button>
            <Button
              variant="outline"
              onClick={handleRejectPayment}
              className="border-destructive text-destructive hover:bg-destructive hover:text-white"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Tolak Pembayaran
            </Button>
            <Button
              onClick={handleConfirmPayment}
              className="bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Konfirmasi Pembayaran
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
