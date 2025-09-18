import React, { useState, useEffect, useCallback } from 'react';
import { CyberAttack, Malware, NewsArticle, Vulnerability, ThreatMapData } from './types';
import { 
  fetchCyberNewsAndAttacks, 
  fetchMalwareInfo,
  fetchVulnerabilities,
  fetchThreatMapData
} from './services/apiService';
import DashboardCard from './components/DashboardCard';
import AttackList from './components/AttackList';
import MalwareList from './components/MalwareList';
import NewsFeed from './components/NewsFeed';
import VulnerabilityList from './components/VulnerabilityList';
import ThreatMap from './components/ThreatMap';
import { ShieldIcon, BugIcon, NewspaperIcon, AlertTriangleIcon, LogoIcon, ShieldExclamationIcon, GlobeIcon } from './components/icons';

const REFRESH_INTERVAL = 60000; // 60 seconds

const App: React.FC = () => {
  const [attacks, setAttacks] = useState<CyberAttack[]>([]);
  const [malware, setMalware] = useState<Malware[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [threatMapData, setThreatMapData] = useState<ThreatMapData[]>([]);

  const [loading, setLoading] = useState({
    attacks: true,
    malware: true,
    news: true,
    vulnerabilities: true,
    threatMap: true,
  });

  const [error, setError] = useState({
    attacks: null,
    malware: null,
    news: null,
    vulnerabilities: null,
    threatMap: null,
  });

  const fetchDashboardData = useCallback(async () => {
    // Set loading state for subsequent refreshes, but not for the initial load
    setLoading(prev => ({ ...prev, attacks: attacks.length === 0, malware: malware.length === 0, news: news.length === 0, vulnerabilities: vulnerabilities.length === 0, threatMap: threatMapData.length === 0 }));
    
    try {
      const { attacks, articles } = await fetchCyberNewsAndAttacks();
      setAttacks(attacks);
      setNews(articles);
    } catch (e: any) {
      setError(prev => ({ ...prev, attacks: e.message, news: e.message }));
    } finally {
      setLoading(prev => ({ ...prev, attacks: false, news: false }));
    }

    try {
      const malwareData = await fetchMalwareInfo();
      setMalware(malwareData);
    } catch (e: any) {
      setError(prev => ({ ...prev, malware: e.message }));
    } finally {
      setLoading(prev => ({ ...prev, malware: false }));
    }
    
    try {
        const cveData = await fetchVulnerabilities();
        setVulnerabilities(cveData);
    } catch (e: any) {
        setError(prev => ({ ...prev, vulnerabilities: e.message }));
    } finally {
        setLoading(prev => ({ ...prev, vulnerabilities: false }));
    }
      
    try {
        const mapData = await fetchThreatMapData();
        setThreatMapData(mapData);
    } catch (e: any) {
        setError(prev => ({ ...prev, threatMap: e.message }));
    } finally {
        setLoading(prev => ({ ...prev, threatMap: false }));
    }
  }, [attacks.length, malware.length, news.length, vulnerabilities.length, threatMapData.length]);

  useEffect(() => {
    fetchDashboardData();
    const intervalId = setInterval(fetchDashboardData, REFRESH_INTERVAL);
    
    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const anyError = Object.values(error).some(e => e !== null);

  return (
    <div className="bg-slate-900 min-h-screen text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center space-x-4">
             <LogoIcon className="h-10 w-10 text-cyan-400" />
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">Cyber Security Threat Dashboard</h1>
                <p className="text-slate-400">Live threat intelligence for SOC analysts.</p>
            </div>
          </div>
          {anyError && (
             <div className="mt-4 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg flex items-center">
                <AlertTriangleIcon className="h-5 w-5 mr-3"/>
                <p>One or more data modules failed to load. The displayed information may be incomplete.</p>
             </div>
          )}
        </header>

        <main className="grid grid-cols-1 gap-6">
            <DashboardCard title="Live Threat Map" icon={<GlobeIcon />} isLoading={loading.threatMap} error={error.threatMap}>
              <ThreatMap data={threatMapData} />
            </DashboardCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DashboardCard title="Latest Cyberattacks" icon={<ShieldIcon />} isLoading={loading.attacks} error={error.attacks}>
                  <AttackList attacks={attacks} />
                </DashboardCard>
              
                <DashboardCard title="Emerging Malware Threats" icon={<BugIcon />} isLoading={loading.malware} error={error.malware}>
                  <MalwareList malware={malware} />
                </DashboardCard>
              
                <DashboardCard title="Top Cybersecurity News" icon={<NewspaperIcon />} isLoading={loading.news} error={error.news}>
                  <NewsFeed articles={news} />
                </DashboardCard>

                <DashboardCard title="Latest Vulnerabilities (CVEs)" icon={<ShieldExclamationIcon />} isLoading={loading.vulnerabilities} error={error.vulnerabilities}>
                    <VulnerabilityList vulnerabilities={vulnerabilities} />
                </DashboardCard>
            </div>
        </main>
        
        <footer className="text-center mt-12 text-slate-500 text-sm">
            <p>Powered by public cybersecurity APIs. Data is for informational purposes only. Auto-refreshes every 60 seconds.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;