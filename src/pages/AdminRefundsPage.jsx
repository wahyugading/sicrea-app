import { CheckCircle, XCircle, Clock, Eye, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { AdminSidebar } from '../components/AdminSidebar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';

export function AdminRefundsPage({ 
  refunds, 
  onNavigate, 
  onLogout,
  onApproveRefund,
  onRejectRefund
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRefund, setSelectedRefund] = useState(null);

  const filteredRefunds = refunds.filter(refund =>
    refund.eventNama.toLowerCase().includes(searchQuery.toLowerCase()) ||
    refund.userId.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-500 hover:bg-green-600">Disetujui</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Ditolak</Badge>;
      case 'pending':
        return <Badge variant="secondary">Menunggu</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const stats = {
    total: refunds.length,
    pending: refunds.filter(r => r.status === 'pending').length,
    approved: refunds.filter(r => r.status === 'approved').length,
    rejected: refunds.filter(r => r.status === 'rejected').length,
    totalAmount: refunds
      .filter(r => r.status === 'approved')
      .reduce((sum, r) => sum + r.jumlah, 0)
  };

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar currentPage="admin-refunds" onNavigate={onNavigate} onLogout={onLogout} />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl mb-2">Kelola Refund</h1>
            <p className="text-muted-foreground">
              Kelola pengajuan refund dari peserta
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-1">Total Pengajuan</p>
                <p className="text-2xl font-semibold">{stats.total}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-1">Menunggu</p>
                <p className="text-2xl font-semibold text-yellow-600">{stats.pending}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-1">Disetujui</p>
                <p className="text-2xl font-semibold text-green-600">{stats.approved}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-1">Total Disetujui</p>
                <p className="text-2xl font-semibold text-primary">{formatPrice(stats.totalAmount)}</p>
              </CardContent>
            </Card>
          </div>

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Cari refund berdasarkan event atau user ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-input-background"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                Menampilkan {filteredRefunds.length} dari {refunds.length} pengajuan
              </p>
            </CardContent>
          </Card>

          {/* Refunds Table */}
          <Card>
            <CardHeader>
              <CardTitle>Daftar Pengajuan Refund</CardTitle>
            </CardHeader>
            <CardContent>
              {filteredRefunds.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID Refund</TableHead>
                        <TableHead>Event</TableHead>
                        <TableHead>No. Rekening</TableHead>
                        <TableHead>Jumlah</TableHead>
                        <TableHead>Tanggal Pengajuan</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Aksi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRefunds.map((refund) => (
                        <TableRow key={refund.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{refund.id}</p>
                              <p className="text-sm text-muted-foreground">User: {refund.userId}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">{refund.eventNama}</span>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm font-mono">{refund.noRekening}</span>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium text-primary">
                              {formatPrice(refund.jumlah)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">
                              {formatDate(refund.tanggalPengajuan)}
                            </span>
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(refund.status)}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setSelectedRefund(refund)}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                Detail
                              </Button>
                              {refund.status === 'pending' && (
                                <>
                                  <Button
                                    size="sm"
                                    onClick={() => onApproveRefund(refund.id)}
                                    className="bg-green-600 hover:bg-green-700"
                                  >
                                    <CheckCircle className="w-4 h-4 mr-1" />
                                    Setujui
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => onRejectRefund(refund.id)}
                                  >
                                    <XCircle className="w-4 h-4 mr-1" />
                                    Tolak
                                  </Button>
                                </>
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
                    <Clock className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-xl mb-2">Tidak ada pengajuan refund</h3>
                  <p className="text-muted-foreground">
                    {searchQuery ? 'Coba ubah kata kunci pencarian' : 'Belum ada pengajuan refund yang diajukan'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Refund Detail Dialog */}
      <Dialog open={!!selectedRefund} onOpenChange={() => setSelectedRefund(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detail Pengajuan Refund</DialogTitle>
            <DialogDescription>
              Informasi lengkap pengajuan refund
            </DialogDescription>
          </DialogHeader>
          {selectedRefund && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">ID Refund</p>
                  <p className="font-medium">{selectedRefund.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  {getStatusBadge(selectedRefund.status)}
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground">Event</p>
                  <p className="font-medium">{selectedRefund.eventNama}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">User ID</p>
                  <p className="font-medium">{selectedRefund.userId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">ID Pendaftaran</p>
                  <p className="font-medium">{selectedRefund.pendaftaranId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">No. Rekening</p>
                  <p className="font-medium font-mono">{selectedRefund.noRekening}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Jumlah Refund</p>
                  <p className="font-medium text-primary">{formatPrice(selectedRefund.jumlah)}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground">Tanggal Pengajuan</p>
                  <p className="font-medium">{formatDate(selectedRefund.tanggalPengajuan)}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-sm text-muted-foreground">Alasan</p>
                  <p className="font-medium">{selectedRefund.alasan}</p>
                </div>
              </div>

              {selectedRefund.status === 'pending' && (
                <div className="flex gap-2 pt-4 border-t">
                  <Button
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    onClick={() => {
                      onApproveRefund(selectedRefund.id);
                      setSelectedRefund(null);
                    }}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Setujui Refund
                  </Button>
                  <Button
                    variant="destructive"
                    className="flex-1"
                    onClick={() => {
                      onRejectRefund(selectedRefund.id);
                      setSelectedRefund(null);
                    }}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Tolak Refund
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
