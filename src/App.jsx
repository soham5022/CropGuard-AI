import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SIHDemoGuide from './components/SIHDemoGuide';
import ScanAnalysisModal from './components/ScanAnalysisModal';

// Pages
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import ScannerPage from './pages/ScannerPage';
import ResultPage from './pages/ResultPage';
import HistoryPage from './pages/HistoryPage';
import DiseaseLibraryPage from './pages/DiseaseLibraryPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';

// Services & Data
import { apiService } from './services/apiService';
import { storageService } from './services/storageService';
import { SAMPLE_PRESETS } from './data/diseaseDatabase';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedPreset, setSelectedPreset] = useState(SAMPLE_PRESETS[0]);
  const [resultData, setResultData] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [language, setLanguage] = useState('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Initialize preferences
  useEffect(() => {
    const settings = storageService.getSettings();
    setIsDemoMode(settings.mode === 'demo');
    if (settings.language) setLanguage(settings.language);
  }, []);

  // Trigger analysis flow
  const handleStartAnalysis = (image, preset) => {
    if (!preset && image && apiService.getConfig().mode === 'demo') {
      window.dispatchEvent(new CustomEvent('measure-input', { detail: image }))
      return
    }
    setIsAnalyzing(true);
  };

  // When multi-step animated scanner finishes
  const handleAnalysisComplete = async () => {
    setIsAnalyzing(false);
    const activeImage = uploadedImage || (selectedPreset ? selectedPreset.image : null);
    const diagnosis = await apiService.predictCropDisease(activeImage, selectedPreset);
    if (diagnosis.warning && !selectedPreset) {
      window.dispatchEvent(new CustomEvent('measure-input', { detail: activeImage }))
      return
    }
    setResultData({
      ...diagnosis,
      imageUrl: activeImage
    });
    setCurrentPage('result');
  };

  const handleSelectPreset = (preset) => {
    setUploadedImage(null);
    setSelectedPreset(preset);
  };

  const handleSelectHistoryScan = (scan) => {
    setResultData({
      crop: scan.crop,
      disease: scan.disease,
      pathogen: scan.pathogen,
      confidence: scan.confidence,
      severity: scan.severity,
      affected_area: scan.affectedArea,
      symptoms: scan.symptoms,
      recommendations: scan.recommendations,
      explanation: scan.explanation,
      heatmap_focal_points: scan.heatmapFocalPoints || [],
      heatmap_url: null,
      imageUrl: scan.imageUrl,
      isLiveApi: false,
      source: 'Stored Historical Diagnostic'
    });
    setUploadedImage(scan.imageUrl);
    setCurrentPage('result');
  };

  const handleNewScan = () => {
    setUploadedImage(null);
    setSelectedPreset(SAMPLE_PRESETS[0]);
    setResultData(null);
    setCurrentPage('scanner');
  };

  return (
    <div className="app-container">
      {/* SIH Presentation Guide Top Bar */}
      <SIHDemoGuide
        onSelectPreset={handleSelectPreset}
        navigateTo={(page) => setCurrentPage(page)}
      />

      {/* Main Responsive Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isDemoMode={isDemoMode}
        language={language}
        setLanguage={setLanguage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Main Page Viewport */}
      <main className="main-content">
        {currentPage === 'landing' && (
          <LandingPage
            setCurrentPage={setCurrentPage}
            onSelectPreset={handleSelectPreset}
            language={language}
          />
        )}

        {currentPage === 'dashboard' && (
          <DashboardPage
            setCurrentPage={setCurrentPage}
            onSelectHistoryScan={handleSelectHistoryScan}
            language={language}
          />
        )}

        {currentPage === 'scanner' && (
          <ScannerPage
            selectedPreset={selectedPreset}
            setSelectedPreset={setSelectedPreset}
            uploadedImage={uploadedImage}
            setUploadedImage={setUploadedImage}
            onAnalyze={handleStartAnalysis}
            language={language}
          />
        )}

        {currentPage === 'result' && (
          <ResultPage
            resultData={resultData}
            uploadedImage={uploadedImage || (selectedPreset ? selectedPreset.image : null)}
            setCurrentPage={setCurrentPage}
            onNewScan={handleNewScan}
            language={language}
          />
        )}

        {currentPage === 'history' && (
          <HistoryPage
            setCurrentPage={setCurrentPage}
            onSelectHistoryScan={handleSelectHistoryScan}
            language={language}
          />
        )}

        {currentPage === 'library' && (
          <DiseaseLibraryPage
            language={language}
          />
        )}

        {currentPage === 'analytics' && (
          <AnalyticsPage
            language={language}
          />
        )}

        {currentPage === 'settings' && (
          <SettingsPage
            isDemoMode={isDemoMode}
            setIsDemoMode={setIsDemoMode}
            language={language}
            setLanguage={setLanguage}
          />
        )}
      </main>

      {/* Animated AI Inference Modal */}
      <ScanAnalysisModal
        isOpen={isAnalyzing}
        imagePreview={uploadedImage || (selectedPreset ? selectedPreset.image : null)}
        onComplete={handleAnalysisComplete}
      />

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
