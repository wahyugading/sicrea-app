import { useState } from 'react';
import { Download, FileText, DollarSign, Users, Calendar, CheckCircle, TrendingUp, Filter } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { AdminSidebar } from '../components/AdminSidebar';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner@2.0.3';

export function AdminReportsPage({ events, pendaftaran, onNavigate, onLogout }) {
  const [selectedEvents, setSelectedEvents] = useState([]);
  const [reportType, setReportType] = useState('participant');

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
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(date);
  };

  const toggleEventSelection = (eventId) => {
    setSelectedEvents(prev =>
      prev.includes(eventId)
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
  };

  const selectAllEvents = () => {
    if (selectedEvents.length === events.length) {
      setSelectedEvents([]);
    } else {
      setSelectedEvents(events.map(e => e.id));
    }
  };

  // Generate Participant Report for Single Event
  const generateParticipantReport = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    const eventRegistrations = pendaftaran.filter(r => r.eventId === eventId);

    const csvContent = [
      ['LAPORAN PESERTA EVENT'],
      ['Event:', event.nama],
      ['Tanggal Event:', formatDate(event.tanggal)],
      ['Lokasi:', event.tempat],
      [''],
      ['No', 'Nama Peserta', 'Email', 'No. Telepon', 'Tanggal Daftar', 'Status', 'Total Bayar'],
      ...eventRegistrations.map((reg, index) => [
        (index + 1).toString(),
        reg.userName,
        reg.userEmail,
        reg.userPhone,
        formatDate(reg.tanggalDaftar),
        reg.status === 'confirmed' ? 'Terkonfirmasi' : reg.status === 'pending' ? 'Pending' : reg.status,
        (reg.pembayaran?.jumlah || 0).toString()
      ]),
      [''],
      ['RINGKASAN'],
      ['Total Peserta:', eventRegistrations.length.toString()],
      ['Terkonfirmasi:', eventRegistrations.filter(r => r.status === 'confirmed').length.toString()],
      ['Pending:', eventRegistrations.filter(r => r.status === 'pending').length.toString()],
      ['Kuota:', event.kuota.toString()],
      ['Sisa Kuota:', (event.kuota - event.jumlahTerdaftar).toString()]
    ].map(row => row.join(',')).join('\n');

    downloadCSV(csvContent, `Laporan-Peserta-${event.nama.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.csv`);
    toast.success('Laporan peserta berhasil diunduh!');
  };

  // Generate Financial Report for Single Event
  const generateFinancialReport = (eventId) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    const eventRegistrations = pendaftaran.filter(r => r.eventId === eventId);
    const confirmedRegistrations = eventRegistrations.filter(r => r.status === 'confirmed');
    const pendingRegistrations = eventRegistrations.filter(r => r.status === 'pending');

    const totalRevenue = confirmedRegistrations.reduce((sum, r) => sum + (r.pembayaran?.jumlah || 0), 0);
    const potentialRevenue = pendingRegistrations.reduce((sum, r) => sum + (r.pembayaran?.jumlah || 0), 0);

    const csvContent = [
      ['LAPORAN KEUANGAN EVENT'],
      ['Event:', event.nama],
      ['Tanggal Event:', formatDate(event.tanggal)],
      ['Harga Tiket:', event.harga.toString()],
      [''],
      ['DETAIL TRANSAKSI'],
      ['No', 'Nama Peserta', 'Email', 'Tanggal Bayar', 'Metode', 'Status', 'Jumlah'],
      ...eventRegistrations.map((reg, index) => [
        (index + 1).toString(),
        reg.userName,
        reg.userEmail,
        reg.pembayaran?.tanggalTransfer ? formatDate(reg.pembayaran.tanggalTransfer) : '-',
        reg.pembayaran?.metode || '-',
        reg.status === 'confirmed' ? 'Lunas' : 'Pending',
        (reg.pembayaran?.jumlah || 0).toString()
      ]),
      [''],
      ['RINGKASAN KEUANGAN'],
      ['Total Peserta Terkonfirmasi:', confirmedRegistrations.length.toString()],
      ['Total Pendapatan Terkonfirmasi:', totalRevenue.toString()],
      ['Total Peserta Pending:', pendingRegistrations.length.toString()],
      ['Potensi Pendapatan Pending:', potentialRevenue.toString()],
      ['Total Potensi Pendapatan:', (totalRevenue + potentialRevenue).toString()],
      [''],
      ['Target Revenue (Kuota Penuh):', (event.harga * event.kuota).toString()],
      ['Persentase Tercapai:', `${((totalRevenue / (event.harga * event.kuota)) * 100).toFixed(2)}%`]
    ].map(row => row.join(',')).join('\n');

    downloadCSV(csvContent, `Laporan-Keuangan-${event.nama.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.csv`);
    toast.success('Laporan keuangan berhasil diunduh!');
  };

  // Generate Accumulated Financial Report
  const generateAccumulatedFinancialReport = () => {
    if (selectedEvents.length === 0) {
      toast.error('Pilih minimal 1 event untuk membuat laporan');
      return;
    }

    const selectedEventData = events.filter(e => selectedEvents.includes(e.id));
    let allRegistrations = [];
    let totalRevenue = 0;
    let totalPotential = 0;
    let totalConfirmed = 0;
    let totalPending = 0;

    const eventSummaries = [['LAPORAN KEUANGAN AKUMULASI'], ['Periode:', new Date().toLocaleDateString('id-ID')], ['Jumlah Event:', selectedEvents.length.toString()], ['']];

    selectedEventData.forEach(event => {
      const eventRegs = pendaftaran.filter(r => r.eventId === event.id);
      const confirmedRegs = eventRegs.filter(r => r.status === 'confirmed');
      const pendingRegs = eventRegs.filter(r => r.status === 'pending');

      const revenue = confirmedRegs.reduce((sum, r) => sum + (r.pembayaran?.jumlah || 0), 0);
      const potential = pendingRegs.reduce((sum, r) => sum + (r.pembayaran?.jumlah || 0), 0);

      totalRevenue += revenue;
      totalPotential += potential;
      totalConfirmed += confirmedRegs.length;
      totalPending += pendingRegs.length;

      eventSummaries.push([
        'Event:',
        event.nama,
        'Peserta:',
        confirmedRegs.length.toString(),
        'Pendapatan:',
        revenue.toString()
      ]);

      allRegistrations.push(...eventRegs.map(r => ({ ...r, eventNama: event.nama })));
    });

    const csvContent = [
      ...eventSummaries,
      [''],
      ['DETAIL TRANSAKSI SEMUA EVENT'],
      ['No', 'Event', 'Nama Peserta', 'Email', 'Tanggal Bayar', 'Status', 'Jumlah'],
      ...allRegistrations.map((reg, index) => [
        (index + 1).toString(),
        reg.eventNama,
        reg.userName,
        reg.userEmail,
        reg.pembayaran?.tanggalTransfer ? formatDate(reg.pembayaran.tanggalTransfer) : '-',
        reg.status === 'confirmed' ? 'Lunas' : 'Pending',
        (reg.pembayaran?.jumlah || 0).toString()
      ]),
      [''],
      ['RINGKASAN TOTAL'],
      ['Total Event:', selectedEvents.length.toString()],
      ['Total Peserta Terkonfirmasi:', totalConfirmed.toString()],
      ['Total Pendapatan Terkonfirmasi:', totalRevenue.toString()],
      ['Total Peserta Pending:', totalPending.toString()],
      ['Potensi Pendapatan Pending:', totalPotential.toString()],
      ['Total Potensi Pendapatan:', (totalRevenue + totalPotential).toString()]
    ].map(row => row.join(',')).join('\n');

    downloadCSV(csvContent, `Laporan-Keuangan-Akumulasi-${new Date().toISOString().split('T')[0]}.csv`);
    toast.success(`Laporan keuangan ${selectedEvents.length} event berhasil diunduh!`);
  };

  const downloadCSV = (content, filename) => {
    const BOM = '\uFEFF'; // Add BOM for Excel UTF-8 support
    const blob = new Blob([BOM + content], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Calculate statistics
  const selectedEventsData = events.filter(e => selectedEvents.includes(e.id));
  const totalSelectedRevenue = selectedEventsData.reduce((sum, event) => {
    const eventRegs = pendaftaran.filter(r => r.eventId === event.id && r.status === 'confirmed');
    return sum + eventRegs.reduce((s, r) => s + (r.pembayaran?.jumlah || 0), 0);
  }, 0);
  const totalSelectedParticipants = selectedEventsData.reduce((sum, event) => {
    return sum + pendaftaran.filter(r => r.eventId === event.id && r.status === 'confirmed').length;
  }, 0);

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar currentPage="admin-reports" onNavigate={onNavigate} onLogout={onLogout} />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl mb-2">Laporan & Analitik</h1>
            <p className="text-muted-foreground">
              Unduh laporan peserta dan keuangan untuk event Anda
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Event Selection Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Filter className="w-5 h-5" />
                    Pilih Event
                  </CardTitle>
                  <CardDescription>
                    Pilih satu atau beberapa event untuk laporan
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-medium">
                        {selectedEvents.length} dari {events.length} dipilih
                      </Label>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={selectAllEvents}
                      >
                        {selectedEvents.length === events.length ? 'Batal Semua' : 'Pilih Semua'}
                      </Button>
                    </div>

                    <Separator />

                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                      {events.map((event) => {
                        const eventRegs = pendaftaran.filter(r => r.eventId === event.id && r.status === 'confirmed');
                        const revenue = eventRegs.reduce((sum, r) => sum + (r.pembayaran?.jumlah || 0), 0);
                        
                        return (
                          <div
                            key={event.id}
                            className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                              selectedEvents.includes(event.id)
                                ? 'border-primary bg-primary/5'
                                : 'border-border hover:border-primary/50'
                            }`}
                            onClick={() => toggleEventSelection(event.id)}
                          >
                            <div className="flex items-start gap-3">
                              <Checkbox
                                checked={selectedEvents.includes(event.id)}
                                onCheckedChange={() => toggleEventSelection(event.id)}
                                className="mt-1"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="font-medium line-clamp-1 mb-1">{event.nama}</p>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                                  <Calendar className="w-3 h-3" />
                                  <span>{formatDate(event.tanggal)}</span>
                                </div>
                                <div className="flex items-center justify-between text-xs">
                                  <span className="text-muted-foreground">
                                    {eventRegs.length} peserta
                                  </span>
                                  <span className="font-medium text-primary">
                                    {formatPrice(revenue)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {selectedEvents.length > 0 && (
                      <>
                        <Separator />
                        <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-4 rounded-lg border border-orange-100">
                          <p className="text-sm font-medium mb-2">Ringkasan Pilihan</p>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Total Peserta:</span>
                              <span className="font-medium">{totalSelectedParticipants}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Total Pendapatan:</span>
                              <span className="font-medium text-primary">
                                {formatPrice(totalSelectedRevenue)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Reports Content */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="participant" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="participant">
                    <Users className="w-4 h-4 mr-2" />
                    Laporan Peserta
                  </TabsTrigger>
                  <TabsTrigger value="financial">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Laporan Keuangan
                  </TabsTrigger>
                </TabsList>

                {/* Participant Report Tab */}
                <TabsContent value="participant" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Laporan Rekapan Peserta
                      </CardTitle>
                      <CardDescription>
                        Unduh daftar peserta lengkap untuk setiap event
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      {selectedEvents.length === 0 ? (
                        <div className="text-center py-12 border-2 border-dashed border-border rounded-lg">
                          <Users className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                          <p className="text-muted-foreground mb-2">Pilih event untuk membuat laporan</p>
                          <p className="text-sm text-muted-foreground">
                            Pilih satu atau lebih event dari panel sebelah kiri
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <p className="text-sm text-muted-foreground mb-4">
                            {selectedEvents.length} event dipilih. Klik tombol unduh untuk setiap event:
                          </p>
                          {selectedEventsData.map((event) => {
                            const eventRegs = pendaftaran.filter(r => r.eventId === event.id);
                            const confirmedCount = eventRegs.filter(r => r.status === 'confirmed').length;
                            
                            return (
                              <Card key={event.id} className="border-2">
                                <CardContent className="p-4">
                                  <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                      <h4 className="mb-2">{event.nama}</h4>
                                      <div className="flex flex-wrap gap-3 text-sm">
                                        <div className="flex items-center gap-1.5 text-muted-foreground">
                                          <Calendar className="w-3.5 h-3.5" />
                                          <span>{formatDate(event.tanggal)}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                          <Users className="w-3.5 h-3.5 text-primary" />
                                          <span className="font-medium">{eventRegs.length} peserta</span>
                                        </div>
                                        <Badge className="bg-green-500">
                                          {confirmedCount} terkonfirmasi
                                        </Badge>
                                      </div>
                                    </div>
                                    <Button
                                      onClick={() => generateParticipantReport(event.id)}
                                      className="bg-primary hover:bg-primary/90"
                                    >
                                      <Download className="w-4 h-4 mr-2" />
                                      Unduh CSV
                                    </Button>
                                  </div>
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Financial Report Tab */}
                <TabsContent value="financial" className="space-y-4">
                  {/* Individual Event Reports */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5" />
                        Laporan Keuangan Per Event
                      </CardTitle>
                      <CardDescription>
                        Unduh laporan keuangan detail untuk setiap event
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      {selectedEvents.length === 0 ? (
                        <div className="text-center py-12 border-2 border-dashed border-border rounded-lg">
                          <DollarSign className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                          <p className="text-muted-foreground mb-2">Pilih event untuk membuat laporan</p>
                          <p className="text-sm text-muted-foreground">
                            Pilih satu atau lebih event dari panel sebelah kiri
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <p className="text-sm text-muted-foreground mb-4">
                            {selectedEvents.length} event dipilih. Klik tombol unduh untuk setiap event:
                          </p>
                          {selectedEventsData.map((event) => {
                            const eventRegs = pendaftaran.filter(r => r.eventId === event.id);
                            const confirmedRegs = eventRegs.filter(r => r.status === 'confirmed');
                            const revenue = confirmedRegs.reduce((sum, r) => sum + (r.pembayaran?.jumlah || 0), 0);
                            const targetRevenue = event.harga * event.kuota;
                            const percentage = targetRevenue > 0 ? ((revenue / targetRevenue) * 100).toFixed(1) : '0';
                            
                            return (
                              <Card key={event.id} className="border-2">
                                <CardContent className="p-4">
                                  <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                      <h4 className="mb-2">{event.nama}</h4>
                                      <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                                        <div>
                                          <p className="text-muted-foreground text-xs mb-1">Harga Tiket</p>
                                          <p className="font-medium">{formatPrice(event.harga)}</p>
                                        </div>
                                        <div>
                                          <p className="text-muted-foreground text-xs mb-1">Pendapatan</p>
                                          <p className="font-medium text-primary">{formatPrice(revenue)}</p>
                                        </div>
                                        <div>
                                          <p className="text-muted-foreground text-xs mb-1">Peserta Bayar</p>
                                          <p className="font-medium">{confirmedRegs.length} orang</p>
                                        </div>
                                        <div>
                                          <p className="text-muted-foreground text-xs mb-1">Target Tercapai</p>
                                          <p className="font-medium text-green-600">{percentage}%</p>
                                        </div>
                                      </div>
                                    </div>
                                    <Button
                                      onClick={() => generateFinancialReport(event.id)}
                                      className="bg-primary hover:bg-primary/90"
                                    >
                                      <Download className="w-4 h-4 mr-2" />
                                      Unduh CSV
                                    </Button>
                                  </div>
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Accumulated Report */}
                  <Card className="border-primary/50">
                    <CardHeader className="bg-gradient-to-br from-orange-50 to-amber-50">
                      <CardTitle className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        Laporan Keuangan Akumulasi
                      </CardTitle>
                      <CardDescription>
                        Gabungkan laporan keuangan dari beberapa event sekaligus
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-6">
                      {selectedEvents.length === 0 ? (
                        <div className="text-center py-8">
                          <p className="text-muted-foreground mb-2">Pilih minimal 1 event</p>
                          <p className="text-sm text-muted-foreground">
                            Untuk membuat laporan akumulasi
                          </p>
                        </div>
                      ) : (
                        <>
                          <div className="bg-white p-4 rounded-lg border mb-4">
                            <p className="text-sm font-medium mb-3">Preview Laporan Akumulasi:</p>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-xs text-muted-foreground mb-1">Total Event</p>
                                <p className="text-xl font-semibold">{selectedEvents.length}</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground mb-1">Total Peserta</p>
                                <p className="text-xl font-semibold">{totalSelectedParticipants}</p>
                              </div>
                              <div className="col-span-2">
                                <p className="text-xs text-muted-foreground mb-1">Total Pendapatan</p>
                                <p className="text-2xl font-semibold text-primary">
                                  {formatPrice(totalSelectedRevenue)}
                                </p>
                              </div>
                            </div>
                          </div>

                          <Button
                            onClick={generateAccumulatedFinancialReport}
                            className="w-full bg-gradient-to-r from-primary to-orange-600 hover:from-primary/90 hover:to-orange-600/90"
                            size="lg"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Unduh Laporan Akumulasi ({selectedEvents.length} Event)
                          </Button>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
