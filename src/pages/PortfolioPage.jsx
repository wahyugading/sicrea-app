import { useState } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Badge } from '../components/ui/badge';
import { Calendar, X } from 'lucide-react';

export function PortfolioPage({ portfolio }) {
  const [selectedPortfolio, setSelectedPortfolio] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-orange-50/30 py-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl mb-4">Portofolio Kegiatan</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dokumentasi berbagai workshop dan event kreatif yang telah kami selenggarakan
          </p>
        </div>

        {/* Portfolio Grid - Masonry Layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer"
              onClick={() => {
                setSelectedPortfolio(item);
                setSelectedImageIndex(0);
              }}
            >
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3] bg-muted">
                <ImageWithFallback
                  src={item.dokumentasi[0]}
                  alt={item.judul}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <Badge className="mb-2">{item.kategori}</Badge>
                    <h3 className="text-white mb-2">{item.judul}</h3>
                    <p className="text-white/90 text-sm line-clamp-2">{item.deskripsi}</p>
                  </div>
                </div>
                {item.dokumentasi.length > 1 && (
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="bg-black/60 text-white border-0">
                      +{item.dokumentasi.length - 1} foto
                    </Badge>
                  </div>
                )}
              </div>

              <div className="px-1">
                <h3 className="mb-1 group-hover:text-primary transition-colors">{item.judul}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{formatDate(item.tanggal)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Portfolio Detail Dialog */}
        <Dialog open={!!selectedPortfolio} onOpenChange={() => setSelectedPortfolio(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            {selectedPortfolio && (
              <>
                <DialogHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <DialogTitle className="text-2xl mb-2">{selectedPortfolio.judul}</DialogTitle>
                      <div className="flex items-center gap-3">
                        <Badge>{selectedPortfolio.kategori}</Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(selectedPortfolio.tanggal)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogHeader>

                <div className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedPortfolio.deskripsi}
                  </p>

                  {/* Main Image */}
                  <div className="relative rounded-xl overflow-hidden aspect-video bg-muted">
                    <ImageWithFallback
                      src={selectedPortfolio.dokumentasi[selectedImageIndex]}
                      alt={`${selectedPortfolio.judul} - Image ${selectedImageIndex + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Thumbnail Gallery */}
                  {selectedPortfolio.dokumentasi.length > 1 && (
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                      {selectedPortfolio.dokumentasi.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImageIndex(index)}
                          className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                            selectedImageIndex === index
                              ? 'border-primary ring-2 ring-primary/20'
                              : 'border-transparent hover:border-primary/50'
                          }`}
                        >
                          <ImageWithFallback
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
