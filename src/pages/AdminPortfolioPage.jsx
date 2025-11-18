import { Plus, Edit, Trash2, Search, Calendar } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { AdminSidebar } from '../components/AdminSidebar';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

export function AdminPortfolioPage({ portfolio, onNavigate, onLogout }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPortfolio = portfolio.filter(item =>
    item.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.kategori.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar currentPage="admin-portfolio" onNavigate={onNavigate} onLogout={onLogout} />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl mb-2">Kelola Portofolio</h1>
              <p className="text-muted-foreground">
                Upload dan kelola dokumentasi kegiatan
              </p>
            </div>
            <Button 
              className="bg-primary hover:bg-primary/90"
              onClick={() => toast.info('Fitur tambah portofolio akan segera hadir')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Portofolio
            </Button>
          </div>

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Cari portofolio berdasarkan judul atau kategori..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-input-background"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                Menampilkan {filteredPortfolio.length} dari {portfolio.length} portofolio
              </p>
            </CardContent>
          </Card>

          {/* Portfolio Grid */}
          {filteredPortfolio.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPortfolio.map((item) => (
                <Card key={item.id} className="group hover:shadow-lg transition-shadow">
                  <div className="relative overflow-hidden aspect-video">
                    <ImageWithFallback
                      src={item.dokumentasi[0]}
                      alt={item.judul}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-white/90 text-foreground border-0 shadow-sm">
                        {item.dokumentasi.length} foto
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-5">
                    <div className="mb-3">
                      <h3 className="mb-2 line-clamp-1">{item.judul}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.deskripsi}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(item.tanggal)}</span>
                      <Badge variant="outline" className="ml-auto">
                        {item.kategori}
                      </Badge>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => onNavigate('admin-edit-portfolio', item.id)}
                      >
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => {
                          if (confirm(`Apakah Anda yakin ingin menghapus portofolio "${item.judul}"?`)) {
                            toast.success('Portofolio berhasil dihapus');
                          }
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-orange-50 to-amber-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-orange-100">
                    <Search className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-xl mb-2">Tidak ada portofolio ditemukan</h3>
                  <p className="text-muted-foreground mb-6">
                    {searchQuery ? 'Coba ubah kata kunci pencarian' : 'Belum ada portofolio yang ditambahkan'}
                  </p>
                  <Button 
                    className="bg-primary hover:bg-primary/90"
                    onClick={() => toast.info('Fitur tambah portofolio akan segera hadir')}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Tambah Portofolio Pertama
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
