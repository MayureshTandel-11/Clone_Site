import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Archives from './pages/Archives';
import CurrentIssue from './pages/CurrentIssue';
import Journals from './pages/Journals';
import InfoPage from './pages/InfoPage';
import EditorialBoard from './pages/EditorialBoard';
import RMSLogin from './pages/RMSLogin';
import AuthorPage from './pages/AuthorPage';
import Downloads from './pages/Downloads';
import PayFees from './pages/PayFees';
import ArticleReader from './pages/ArticleReader';
import SubmitPaper from './pages/SubmitPaper';
import TrackPaper from './pages/TrackPaper';
import VerifyCertificate from './pages/VerifyCertificate';
import Guidelines from './pages/Guidelines';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/archives" element={<Archives />} />
            <Route path="/current-issue" element={<CurrentIssue />} />
            <Route path="/journals" element={<Journals />} />
            <Route path="/info/:slug" element={<InfoPage />} />
            <Route path="/editorial/board" element={<EditorialBoard />} />
            <Route path="/editorial/rms" element={<RMSLogin />} />
            <Route path="/authors/downloads" element={<Downloads />} />
            <Route path="/authors/pay" element={<PayFees />} />
            <Route path="/authors/:slug" element={<AuthorPage />} />
            <Route path="/article/:id" element={<ArticleReader />} />
            <Route path="/submit" element={<SubmitPaper />} />
            <Route path="/track" element={<TrackPaper />} />
            <Route path="/verify/:paperId" element={<VerifyCertificate />} />
            <Route path="/guidelines" element={<Guidelines />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
