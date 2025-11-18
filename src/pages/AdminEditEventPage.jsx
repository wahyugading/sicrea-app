import { useState } from 'react';
import { ChevronLeft, Save, Calendar, MapPin, Users, DollarSign, Tag, Clock, Image as ImageIcon, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { AdminSidebar } from '../components/AdminSidebar';
import { toast } from 'sonner@2.0.3';

export function AdminEditEventPage({ event, onNavigate, onLogout, onSave }) {
  const [formData, setFormData] = useState({
    nama: event.nama,
    deskripsi: event.deskripsi,
    tanggal: event.tanggal,
    waktu: event.waktu,
    tempat: event.tempat,
    kuota: event.kuota.toString(),
    harga: event.harga.toString(),
    kategori: event.kategori,
    image: event.image,
    instrukturNama: event.instruktur.nama,
    instrukturBio: event.instruktur.bio,
    instrukturFoto: event.instruktur.foto
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const updatedEvent = {
      ...event,
      nama: formData.nama,
      deskripsi: formData.deskripsi,
      tanggal: formData.tanggal,
      waktu: formData.waktu,
      tempat: formData.tempat,
      kuota: parseInt(formData.kuota),
      harga: parseInt(formData.harga),
      kategori: formData.kategori,
      image: formData.image,
      instruktur: {
        nama: formData.instrukturNama,
        bio: formData.instrukturBio,
        foto: formData.instrukturFoto
      }
    };

    if (onSave) {
      onSave(updatedEvent);
    }
    
    toast.success('Event berhasil diperbarui!');
    onNavigate('admin-events');
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar currentPage="admin-events" onNavigate={onNavigate} onLogout={onLogout} />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 max-w-4xl">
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

            <div>
              <h1 className="text-3xl mb-2">Edit Event</h1>
              <p className="text-muted-foreground">
                Perbarui informasi event yang sudah ada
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
                  <Label htmlFor="nama">Nama Event *</Label>
                  <div className="relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="nama"
                      type="text"
                      value={formData.nama}
                      onChange={(e) => handleChange('nama', e.target.value)}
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
                    <Label htmlFor="kategori">Kategori *</Label>
                    <Input
                      id="kategori"
                      type="text"
                      value={formData.kategori}
                      onChange={(e) => handleChange('kategori', e.target.value)}
                      className="bg-input-background"
                      placeholder="Contoh: Keramik, Lukis, Fotografi"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="image">URL Gambar</Label>
                    <div className="relative">
                      <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="image"
                        type="text"
                        value={formData.image}
                        onChange={(e) => handleChange('image', e.target.value)}
                        className="pl-10 bg-input-background"
                        placeholder="https://..."
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Event Details */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Detail Event</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tanggal">Tanggal *</Label>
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
                    <Label htmlFor="waktu">Waktu *</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="waktu"
                        type="text"
                        value={formData.waktu}
                        onChange={(e) => handleChange('waktu', e.target.value)}
                        className="pl-10 bg-input-background"
                        placeholder="Contoh: 09:00 - 15:00"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tempat">Lokasi/Tempat *</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="tempat"
                      type="text"
                      value={formData.tempat}
                      onChange={(e) => handleChange('tempat', e.target.value)}
                      className="pl-10 bg-input-background"
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="kuota">Kuota Peserta *</Label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="kuota"
                        type="number"
                        min="1"
                        value={formData.kuota}
                        onChange={(e) => handleChange('kuota', e.target.value)}
                        className="pl-10 bg-input-background"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="harga">Harga (Rp) *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="harga"
                        type="number"
                        min="0"
                        value={formData.harga}
                        onChange={(e) => handleChange('harga', e.target.value)}
                        className="pl-10 bg-input-background"
                        placeholder="0 untuk gratis"
                        required
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Instructor Information */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Informasi Instruktur</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="instrukturNama">Nama Instruktur *</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="instrukturNama"
                        type="text"
                        value={formData.instrukturNama}
                        onChange={(e) => handleChange('instrukturNama', e.target.value)}
                        className="pl-10 bg-input-background"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="instrukturFoto">URL Foto Instruktur</Label>
                    <div className="relative">
                      <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="instrukturFoto"
                        type="text"
                        value={formData.instrukturFoto}
                        onChange={(e) => handleChange('instrukturFoto', e.target.value)}
                        className="pl-10 bg-input-background"
                        placeholder="https://..."
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instrukturBio">Bio Instruktur</Label>
                  <Textarea
                    id="instrukturBio"
                    value={formData.instrukturBio}
                    onChange={(e) => handleChange('instrukturBio', e.target.value)}
                    className="min-h-[80px] bg-input-background"
                    placeholder="Pengalaman dan keahlian instruktur"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => onNavigate('admin-events')}
                className="flex-1"
              >
                Batal
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary/90"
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
