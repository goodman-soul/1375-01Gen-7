import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import Explore from '@/pages/Explore';
import ArtifactDetail from '@/pages/ArtifactDetail';
import Workshop from '@/pages/Workshop';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-clay-50">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/artifact/:id" element={<ArtifactDetail />} />
            <Route path="/workshop" element={<Workshop />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
