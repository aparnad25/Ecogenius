import Layout from "./Layout.jsx";

import ScanItem from "./ScanItem";

import SearchGuide from "./SearchGuide";

import Dashboard from "./Dashboard";

import Community from "./Community";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    ScanItem: ScanItem,
    
    SearchGuide: SearchGuide,
    
    Dashboard: Dashboard,
    
    Community: Community,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<ScanItem />} />
                
                
                <Route path="/ScanItem" element={<ScanItem />} />
                
                <Route path="/SearchGuide" element={<SearchGuide />} />
                
                <Route path="/Dashboard" element={<Dashboard />} />
                
                <Route path="/Community" element={<Community />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}