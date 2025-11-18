import { Calendar, Users, DollarSign, TrendingUp, Eye, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { AdminSidebar } from '../components/AdminSidebar';

export function AdminDashboard({ events, pendaftaran, refunds, onNavigate, onLogout }) {
  const activeEvents = events.filter(e => new Date(e.tanggal) >= new Date()).length;
  const totalParticipants = pendaftaran.length;
  const confirmedParticipants = pendaftaran.filter(r => r.status === 'confirmed').length;
  const totalRevenue = pendaftaran
    .filter(r => r.status === 'confirmed')
    .reduce((sum, r) => sum + (r.pembayaran?.jumlah || 0), 0);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const stats = [
    {
      title: 'Event Aktif',
      value: activeEvents,
      icon: Calendar,
      color: 'from-blue-500 to-blue-600',
      change: '+12%'
    },
    {
      title: 'Total Peserta',
      value: totalParticipants,
      icon: Users,
      color: 'from-green-500 to-green-600',
      change: '+23%'
    },
    {
      title: 'Pendapatan',
      value: formatPrice(totalRevenue),
      icon: DollarSign,
      color: 'from-orange-500 to-orange-600',
      change: '+18%'
    },
    {
      title: 'Terkonfirmasi',
      value: confirmedParticipants,
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600',
      change: '+5%'
    }
  ];

  const recentRegistrations = pendaftaran.slice(0, 5);
  const upcomingEvents = events
    .filter(e => new Date(e.tanggal) >= new Date())
    .sort((a, b) => new Date(a.tanggal).getTime() - new Date(b.tanggal).getTime())
    .slice(0, 5);

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar currentPage="admin" onNavigate={onNavigate} onLogout={onLogout} />
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl mb-2">Dashboard Admin</h1>
            <p className="text-muted-foreground">
              Selamat datang kembali! Berikut ringkasan aktivitas platform Anda.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-sm text-muted-foreground">{stat.title}</p>
                      <div className={`bg-gradient-to-br ${stat.color} p-2 rounded-lg`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-2xl font-semibold mb-1">{stat.value}</p>
                        <p className="text-xs text-green-600">{stat.change} dari bulan lalu</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Registrations */}
            <Card>
              <CardHeader>
                <CardTitle>Pendaftaran Terbaru</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentRegistrations.map((registration) => (
                    <div
                      key={registration.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-sm">{registration.userName}</p>
                        <p className="text-xs text-muted-foreground">{registration.eventNama}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-primary">
                          {formatPrice(registration.pembayaran?.jumlah || 0)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {registration.status === 'confirmed' ? 'Terkonfirmasi' : 'Pending'}
                        </p>
                      </div>
                    </div>
                  ))}
                  
                  {recentRegistrations.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      Belum ada pendaftaran
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle>Event Mendatang</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                      onClick={() => onNavigate('admin-participants', event.id)}
                    >
                      <div className="flex-1">
                        <p className="font-medium text-sm line-clamp-1">{event.nama}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(event.tanggal).toLocaleDateString('id-ID')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          {event.jumlahTerdaftar}/{event.kuota}
                        </p>
                        <p className="text-xs text-muted-foreground">peserta</p>
                      </div>
                    </div>
                  ))}
                  
                  {upcomingEvents.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      Belum ada event mendatang
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Aksi Cepat</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-3 gap-4">
                <button
                  onClick={() => onNavigate('admin-events')}
                  className="p-4 rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-accent transition-colors text-left"
                >
                  <Calendar className="w-8 h-8 text-primary mb-2" />
                  <h4 className="mb-1">Kelola Event</h4>
                  <p className="text-sm text-muted-foreground">
                    Tambah, edit, atau hapus event
                  </p>
                </button>

                <button
                  onClick={() => onNavigate('admin-portfolio')}
                  className="p-4 rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-accent transition-colors text-left"
                >
                  <Eye className="w-8 h-8 text-primary mb-2" />
                  <h4 className="mb-1">Kelola Portofolio</h4>
                  <p className="text-sm text-muted-foreground">
                    Upload dokumentasi kegiatan
                  </p>
                </button>

                <button
                  onClick={() => onNavigate('home')}
                  className="p-4 rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-accent transition-colors text-left"
                >
                  <TrendingUp className="w-8 h-8 text-primary mb-2" />
                  <h4 className="mb-1">Lihat Website</h4>
                  <p className="text-sm text-muted-foreground">
                    Preview tampilan publik
                  </p>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
