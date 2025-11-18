import { Plus, Edit, Trash2, Users, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { AdminSidebar } from '../components/AdminSidebar';
import { toast } from 'sonner@2.0.3';

export function AdminEventsPage({ events, onNavigate, onLogout }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = events.filter(event =>
    event.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.kategori.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(date);
  };

  const getEventStatus = (event) => {
    const eventDate = new Date(event.tanggal);
    const now = new Date();
    const spotsLeft = event.kuota - event.jumlahTerdaftar;

    if (eventDate < now) {
      return { label: 'Selesai', variant: 'outline' };
    } else if (spotsLeft === 0) {
      return { label: 'Penuh', variant: 'destructive' };
    } else {
      return { label: 'Aktif', variant: 'default' };
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar currentPage="admin-events" onNavigate={onNavigate} onLogout={onLogout} />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl mb-2">Kelola Event</h1>
              <p className="text-muted-foreground">
                Tambah, edit, atau hapus event dan workshop
              </p>
            </div>
            <Button 
              className="bg-primary hover:bg-primary/90"
              onClick={() => toast.info('Fitur tambah event akan segera hadir')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Event Baru
            </Button>
          </div>

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Cari event berdasarkan nama atau kategori..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-input-background"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                Menampilkan {filteredEvents.length} dari {events.length} event
              </p>
            </CardContent>
          </Card>

          {/* Events Table */}
          <Card>
            <CardHeader>
              <CardTitle>Daftar Event</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama Event</TableHead>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Kategori</TableHead>
                      <TableHead>Kuota</TableHead>
                      <TableHead>Harga</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredEvents.map((event) => {
                      const status = getEventStatus(event);
                      return (
                        <TableRow key={event.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{event.nama}</p>
                              <p className="text-sm text-muted-foreground line-clamp-1">
                                {event.tempat}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm">{formatDate(event.tanggal)}</span>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{event.kategori}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className="text-sm">
                                {event.jumlahTerdaftar}/{event.kuota}
                              </span>
                              <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-primary"
                                  style={{
                                    width: `${(event.jumlahTerdaftar / event.kuota) * 100}%`
                                  }}
                                />
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium text-primary">
                              {formatPrice(event.harga)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge variant={status.variant}>{status.label}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => onNavigate('admin-participants', event.id)}
                                title="Lihat Peserta"
                              >
                                <Users className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => onNavigate('admin-edit-event', event.id)}
                                title="Edit Event"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                onClick={() => {
                                  if (confirm(`Apakah Anda yakin ingin menghapus event "${event.nama}"?`)) {
                                    toast.success('Event berhasil dihapus');
                                  }
                                }}
                                title="Hapus Event"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>

                {filteredEvents.length === 0 && (
                  <div className="text-center py-12">
                    <div className="bg-gradient-to-br from-orange-50 to-amber-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-orange-100">
                      <Search className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-xl mb-2">Tidak ada event ditemukan</h3>
                    <p className="text-muted-foreground">
                      {searchQuery ? 'Coba ubah kata kunci pencarian' : 'Belum ada event yang ditambahkan'}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
