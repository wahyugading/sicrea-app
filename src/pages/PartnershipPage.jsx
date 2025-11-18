import { Download, MessageCircle, Handshake, TrendingUp, Users, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function PartnershipPage({ portfolio }) {
  const benefits = [
    {
      icon: Users,
      title: 'Jangkauan Luas',
      description: '2,500+ peserta aktif dan 50+ instruktur expert di berbagai bidang kreatif'
    },
    {
      icon: TrendingUp,
      title: 'Track Record Terbukti',
      description: '150+ event terselenggara dengan tingkat kepuasan peserta 95%'
    },
    {
      icon: Award,
      title: 'Kualitas Terjamin',
      description: 'Standar penyelenggaraan workshop profesional dengan fasilitas lengkap'
    },
    {
      icon: Handshake,
      title: 'Kolaborasi Fleksibel',
      description: 'Berbagai model kerjasama yang dapat disesuaikan dengan kebutuhan mitra'
    }
  ];

  const collaborationModels = [
    {
      title: 'Sponsor Event',
      description: 'Brand exposure melalui event workshop dengan ratusan peserta potensial',
      features: ['Logo placement di semua materi promosi', 'Booth activation di area event', 'Social media exposure', 'Direct engagement dengan target audience']
    },
    {
      title: 'Venue Partnership',
      description: 'Kerjasama penyediaan tempat untuk berbagai workshop dan event kreatif',
      features: ['Penggunaan ruang secara berkala', 'Promosi venue ke komunitas kami', 'Revenue sharing model', 'Peningkatan foot traffic']
    },
    {
      title: 'Corporate Workshop',
      description: 'Program workshop khusus untuk team building dan employee development',
      features: ['Customized workshop content', 'Instruktur berpengalaman', 'Flexible scheduling', 'Sertifikat untuk peserta']
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-white py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6 border border-orange-200">
                <Handshake className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Partnership & Kolaborasi</span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl xl:text-6xl mb-6 bg-gradient-to-r from-stone-900 via-stone-800 to-stone-700 bg-clip-text text-transparent">
                Mari Berkolaborasi Mengembangkan Ekosistem Kreatif
              </h1>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Bergabunglah dengan kami untuk menciptakan dampak positif bagi komunitas kreatif Indonesia. 
                Berbagai model kerjasama yang dapat disesuaikan dengan kebutuhan bisnis Anda.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-base px-6"
                  onClick={() => {
                    alert('Proposal akan segera diunduh. Silakan tunggu beberapa saat.');
                  }}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Unduh Proposal
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="text-base px-6"
                  onClick={() => {
                    window.open('https://wa.me/6281234567890?text=Halo%20Kreasi%20Hangat,%20saya%20tertarik%20untuk%20berdiskusi%20tentang%20partnership', '_blank');
                  }}
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Diskusi via WhatsApp
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                  alt="Partnership"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">Mengapa Bermitra dengan Kami?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dapatkan berbagai keuntungan dari kolaborasi strategis dengan Kreasi Hangat
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-colors">
                <CardContent className="p-6">
                  <div className="bg-gradient-to-br from-orange-50 to-amber-50 w-14 h-14 rounded-xl flex items-center justify-center mb-4 border border-orange-100">
                    <benefit.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">Portfolio Terbaik Kami</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Lihat hasil kolaborasi dan event yang telah kami selenggarakan
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {portfolio.slice(0, 6).map((item) => (
              <div 
                key={item.id}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3]">
                  <ImageWithFallback
                    src={item.dokumentasi[0]}
                    alt={item.judul}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="text-white">
                      <p className="text-sm mb-1">{item.kategori}</p>
                      <p className="line-clamp-2">{item.deskripsi}</p>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs">
                      {new Date(item.tanggal).getFullYear()}
                    </div>
                  </div>
                </div>
                <h3 className="group-hover:text-primary transition-colors">{item.judul}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Models Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl mb-4">Model Kolaborasi</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Berbagai pilihan kerjasama yang dapat disesuaikan dengan kebutuhan Anda
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {collaborationModels.map((model, index) => (
              <Card key={index} className="border-2 hover:shadow-xl transition-all hover:border-primary">
                <CardContent className="p-8">
                  <div className="bg-gradient-to-br from-primary to-orange-600 text-white w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                    <span className="font-semibold">{index + 1}</span>
                  </div>
                  <h3 className="mb-3">{model.title}</h3>
                  <p className="text-muted-foreground mb-6">{model.description}</p>
                  <div className="space-y-3">
                    {model.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-orange-600 text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl mb-4">
              Tertarik untuk Berkolaborasi?
            </h2>
            <p className="text-lg text-orange-100 mb-8">
              Hubungi kami untuk mendiskusikan peluang kerjasama yang saling menguntungkan. 
              Tim kami siap membantu mewujudkan kolaborasi terbaik.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg"
                variant="secondary"
                className="px-8"
                onClick={() => {
                  alert('Proposal akan segera diunduh. Silakan tunggu beberapa saat.');
                }}
              >
                <Download className="w-4 h-4 mr-2" />
                Unduh Proposal Partnership
              </Button>
              <Button 
                size="lg"
                className="px-8 bg-white text-primary hover:bg-white/90"
                onClick={() => {
                  window.open('https://wa.me/6281234567890?text=Halo%20Kreasi%20Hangat,%20saya%20tertarik%20untuk%20berdiskusi%20tentang%20partnership', '_blank');
                }}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Hubungi Kami
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <p className="text-sm text-orange-100 mt-6">
              Email: partnership@kreasihangat.com | WhatsApp: +62 812 3456 7890
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
