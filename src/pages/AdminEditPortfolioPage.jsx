import { useState } from 'react';
import { ChevronLeft, Save, Calendar, Tag, Image as ImageIcon, Plus, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { AdminSidebar } from '../components/AdminSidebar';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

export function AdminEditPortfolioPage({ portfolio, onNavigate, onLogout, onSave }) {
  const [formData, setFormData] = useState({
    judul: portfolio.judul,
    deskripsi: portfolio.deskripsi,
    tanggal: portfolio.tanggal,
    kategori: portfolio.kategori,
    dokumentasi: [...portfolio.dokumentasi]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const updatedPortfolio = {
      ...portfolio,
      judul: formData.judul,
      deskripsi: formData.deskripsi,
      tanggal: formData.tanggal,
      kategori: formData.kategori,
      dokumentasi: formData.dokumentasi
    };

    if (onSave) {
      onSave(updatedPortfolio);
    }
    
    toast.success('Portofolio berhasil diperbarui!');
    onNavigate('admin-portfolio');
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddImage = () => {
    const newImageUrl = prompt('Masukkan URL gambar:');
    if (newImageUrl && newImageUrl.trim()) {
      setFormData(prev => ({
        ...prev,
        dokumentasi: [...prev.dokumentasi, newImageUrl.trim()]
      }));
    }
  };

  const handleRemoveImage = (index) => {
    setFormData(prev => ({
      ...prev,
      dokumentasi: prev.dokumentasi.filter((_, i) => i !== index)
    }));
  };

  const handleUpdateImage = (index) => {
    const newImageUrl = prompt('Masukkan URL gambar baru:', formData.dokumentasi[index]);
    if (newImageUrl && newImageUrl.trim()) {
      setFormData(prev => ({
        ...prev,
        dokumentasi: prev.dokumentasi.map((url, i) => i === index ? newImageUrl.trim() : url)
      }));
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar currentPage="admin-portfolio" onNavigate={onNavigate} onLogout={onLogout} />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={() => onNavigate('admin-portfolio')}
              className="mb-4"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Kembali ke Kelola Portofolio
            </Button>

            <div>
              <h1 className="text-3xl mb-2">Edit Portofolio</h1>
              <p className="text-muted-foreground">
                Perbarui informasi dokumentasi kegiatan
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Basic Information */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Informasi Dasar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="judul">Judul Portofolio *</Label>
                  <div className="relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="judul"
                      type="text"
                      value={formData.judul}
                      onChange={(e) => handleChange('judul', e.target.value)}
                      className="pl-10 bg-input-background"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deskripsi">Deskripsi *</Label>
                  <Textarea
                    id="deskripsi"
                    value={formData.deskripsi}
                    onChange={(e) => handleChange('deskripsi', e.target.value)}
                    className="min-h-[120px] bg-input-background"
                    required
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tanggal">Tanggal Event *</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="tanggal"
                        type="date"
                        value={formData.tanggal}
                        onChange={(e) => handleChange('tanggal', e.target.value)}
                        className="pl-10 bg-input-background"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="kategori">Kategori *</Label>
                    <Input
                      id="kategori"
                      type="text"
                      value={formData.kategori}
                      onChange={(e) => handleChange('kategori', e.target.value)}
                      className="bg-input-background"
                      placeholder="Contoh: Keramik, Event, Workshop"
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Documentation/Images */}
            <Card className="mb-6">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Dokumentasi Foto</CardTitle>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleAddImage}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Tambah Foto
                </Button>
              </CardHeader>
              <CardContent>
                {formData.dokumentasi.length > 0 ? (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {formData.dokumentasi.map((imageUrl, index) => (
                      <div key={index} className="relative group">
                        <div className="aspect-video rounded-lg overflow-hidden border-2 border-border">
                          <ImageWithFallback
                            src={imageUrl}
                            alt={`Dokumentasi ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            className="h-7 w-7 p-0"
                            onClick={() => handleUpdateImage(index)}
                            title="Edit URL"
                          >
                            <ImageIcon className="w-3.5 h-3.5" />
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="destructive"
                            className="h-7 w-7 p-0"
                            onClick={() => handleRemoveImage(index)}
                            title="Hapus"
                          >
                            <X className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 text-center">
                          Foto {index + 1}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 border-2 border-dashed border-border rounded-lg">
                    <ImageIcon className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">Belum ada foto dokumentasi</p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleAddImage}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Tambah Foto Pertama
                    </Button>
                  </div>
                )}

                {formData.dokumentasi.length > 0 && (
                  <p className="text-sm text-muted-foreground mt-4">
                    Total: {formData.dokumentasi.length} foto dokumentasi
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => onNavigate('admin-portfolio')}
                className="flex-1"
              >
                Batal
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary/90"
                disabled={formData.dokumentasi.length === 0}
              >
                <Save className="w-4 h-4 mr-2" />
                Simpan Perubahan
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
