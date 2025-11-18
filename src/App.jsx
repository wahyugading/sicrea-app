import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { EventsPage } from './pages/EventsPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PartnershipPage } from './pages/PartnershipPage';
import { AboutPage } from './pages/AboutPage';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import { UserProfilePage } from './pages/UserProfilePage';
import { EventRegistrationPage } from './pages/EventRegistrationPage';
import { EventTicketPage } from './pages/EventTicketPage';
import { RefundRequestPage } from './pages/RefundRequestPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminEventsPage } from './pages/AdminEventsPage';
import { AdminEditEventPage } from './pages/AdminEditEventPage';
import { AdminParticipantsPage } from './pages/AdminParticipantsPage';
import { AdminPortfolioPage } from './pages/AdminPortfolioPage';
import { AdminEditPortfolioPage } from './pages/AdminEditPortfolioPage';
import { AdminReportsPage } from './pages/AdminReportsPage';
import { AdminRefundsPage } from './pages/AdminRefundsPage';
import { AdminRegistrationDetailPage } from './pages/AdminRegistrationDetailPage';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import {
  mockEvents,
  mockPortfolio,
  mockPendaftaran,
  mockRefunds,
  mockCurrentUser
} from './lib/data';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedId, setSelectedId] = useState(null);
  const [userRole, setUserRole] = useState('guest');
  const [pendaftaran, setPendaftaran] = useState(mockPendaftaran);
  const [refunds, setRefunds] = useState(mockRefunds);

  const handleNavigate = (page, id) => {
    setCurrentPage(page);
    setSelectedId(id || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (email, password, role) => {
    setUserRole(role);
    toast.success(`Selamat datang! Login sebagai ${role === 'admin' ? 'Admin' : 'User'}`);
    
    if (role === 'admin') {
      handleNavigate('admin');
    } else {
      handleNavigate('profile');
    }
  };

  const handleLogout = () => {
    setUserRole('guest');
    toast.success('Anda telah logout');
    handleNavigate('home');
  };

  const handleConfirmPayment = (registrationId) => {
    setPendaftaran(prev =>
      prev.map(reg =>
        reg.id === registrationId ? { ...reg, status: 'confirmed' } : reg
      )
    );
    toast.success('Pembayaran berhasil dikonfirmasi');
  };

  const handleRejectPayment = (registrationId, note) => {
    setPendaftaran(prev =>
      prev.map(reg =>
        reg.id === registrationId ? { ...reg, status: 'cancelled' } : reg
      )
    );
    toast.success('Pembayaran ditolak');
  };

  const handleApproveRefund = (refundId) => {
    setRefunds(prev =>
      prev.map(ref =>
        ref.id === refundId ? { ...ref, status: 'approved' } : ref
      )
    );
    toast.success('Refund berhasil disetujui');
  };

  const handleRejectRefund = (refundId) => {
    setRefunds(prev =>
      prev.map(ref =>
        ref.id === refundId ? { ...ref, status: 'rejected' } : ref
      )
    );
    toast.success('Refund ditolak');
  };

  const handleRegister = async ({ name, email, password } = {}) => {
    toast.success('Registrasi berhasil. Silakan masuk.');
    handleNavigate('login');
  };

  const isAdminPage = currentPage.startsWith('admin');
  const showHeaderFooter = !isAdminPage;

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            upcomingEvents={mockEvents.slice(0, 6)}
            recentPortfolio={mockPortfolio.slice(0, 3)}
            onNavigate={handleNavigate}
          />
        );

      case 'events':
        return <EventsPage events={mockEvents} onNavigate={handleNavigate} />;

      case 'event-detail':
        const event = mockEvents.find(e => e.id === selectedId);
        if (!event) return <div>Event tidak ditemukan</div>;
        return (
          <EventDetailPage
            event={event}
            onNavigate={handleNavigate}
            userRole={userRole}
          />
        );

      case 'portfolio':
        return <PortfolioPage portfolio={mockPortfolio} />;

      case 'partnership':
        return <PartnershipPage portfolio={mockPortfolio} />;

      case 'about':
        return <AboutPage />;

      case 'login':
        return <LoginPage onLogin={handleLogin} onNavigate={handleNavigate} />;

      case 'register':
        return <RegisterPage onRegister={handleRegister} onNavigate={handleNavigate} />;

      case 'profile':
        if (userRole !== 'user') {
          handleNavigate('login');
          return null;
        }
        return (
          <UserProfilePage
            user={mockCurrentUser}
            pendaftaran={pendaftaran.filter(r => r.userId === mockCurrentUser.id)}
            refunds={refunds.filter(r => r.userId === mockCurrentUser.id)}
            onNavigate={handleNavigate}
          />
        );

      case 'register-event':
        if (userRole !== 'user') {
          handleNavigate('login');
          return null;
        }
        const registerEvent = mockEvents.find(e => e.id === selectedId);
        if (!registerEvent) return <div>Event tidak ditemukan</div>;
        return (
          <EventRegistrationPage
            event={registerEvent}
            currentUser={mockCurrentUser}
            onNavigate={handleNavigate}
          />
        );

      case 'event-ticket':
        if (userRole !== 'user') {
          handleNavigate('login');
          return null;
        }
        const ticketRegistration = pendaftaran.find(r => r.id === selectedId);
        if (!ticketRegistration) return <div>Tiket tidak ditemukan</div>;
        const ticketEvent = mockEvents.find(e => e.id === ticketRegistration.eventId);
        if (!ticketEvent) return <div>Event tidak ditemukan</div>;
        return (
          <EventTicketPage
            event={ticketEvent}
            registration={ticketRegistration}
            onNavigate={handleNavigate}
          />
        );

      case 'refund-request':
        if (userRole !== 'user') {
          handleNavigate('login');
          return null;
        }
        const refundRegistration = pendaftaran.find(r => r.id === selectedId);
        if (!refundRegistration) return <div>Pendaftaran tidak ditemukan</div>;
        const refundEvent = mockEvents.find(e => e.id === refundRegistration.eventId);
        if (!refundEvent) return <div>Event tidak ditemukan</div>;
        return (
          <RefundRequestPage
            event={refundEvent}
            registration={refundRegistration}
            onNavigate={handleNavigate}
          />
        );

      case 'admin':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        return (
          <AdminDashboard
            events={mockEvents}
            pendaftaran={pendaftaran}
            refunds={refunds}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-events':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        return (
          <AdminEventsPage
            events={mockEvents}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-edit-event':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        const editEvent = mockEvents.find(e => e.id === selectedId);
        if (!editEvent) return <div>Event tidak ditemukan</div>;
        return (
          <AdminEditEventPage
            event={editEvent}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-participants':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        const participantEvent = mockEvents.find(e => e.id === selectedId);
        if (!participantEvent) return <div>Event tidak ditemukan</div>;
        return (
          <AdminParticipantsPage
            event={participantEvent}
            pendaftaran={pendaftaran}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            onConfirmPayment={handleConfirmPayment}
          />
        );

      case 'admin-registration-detail':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        const detailRegistration = pendaftaran.find(r => r.id === selectedId);
        if (!detailRegistration) return <div>Pendaftaran tidak ditemukan</div>;
        const detailEvent = mockEvents.find(e => e.id === detailRegistration.eventId);
        if (!detailEvent) return <div>Event tidak ditemukan</div>;
        return (
          <AdminRegistrationDetailPage
            registration={detailRegistration}
            event={detailEvent}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            onConfirmPayment={handleConfirmPayment}
            onRejectPayment={handleRejectPayment}
          />
        );

      case 'admin-portfolio':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        return (
          <AdminPortfolioPage
            portfolio={mockPortfolio}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-edit-portfolio':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        const editPortfolio = mockPortfolio.find(p => p.id === selectedId);
        if (!editPortfolio) return <div>Portofolio tidak ditemukan</div>;
        return (
          <AdminEditPortfolioPage
            portfolio={editPortfolio}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-reports':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        return (
          <AdminReportsPage
            events={mockEvents}
            pendaftaran={pendaftaran}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        );

      case 'admin-refunds':
        if (userRole !== 'admin') {
          handleNavigate('login');
          return null;
        }
        return (
          <AdminRefundsPage
            refunds={refunds}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            onApproveRefund={handleApproveRefund}
            onRejectRefund={handleRejectRefund}
          />
        );

      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {showHeaderFooter && (
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          userRole={userRole}
          onLogout={handleLogout}
        />
      )}
      
      <main className={showHeaderFooter ? 'flex-1' : ''}>
        {renderPage()}
      </main>

      {showHeaderFooter && <Footer onNavigate={handleNavigate} />}

      <Toaster position="top-right" richColors />
    </div>
  );
}
