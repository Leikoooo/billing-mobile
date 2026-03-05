import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { BarChartOutlined, FileOutlined, PlayCircleOutlined, UnorderedListOutlined } from '@ant-design/icons';
import ImportPage from './pages/ImportPage';
import BillingPage from './pages/BillingPage';
import SummaryPage from './pages/SummaryPage';
import DetailsPage from './pages/DetailsPage';
import './App.css';

const { Header, Content, Sider } = Layout;

const NAV_ITEMS = [
    { key: '/import', icon: <FileOutlined />, label: 'Импорт файлов' },
    { key: '/billing', icon: <PlayCircleOutlined />, label: 'Тарификация' },
    { key: '/summary', icon: <BarChartOutlined />, label: 'Итоги' },
];

const AppLayout: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);

    const selectedKey = NAV_ITEMS.find(item => location.pathname.startsWith(item.key))?.key || '/import';

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
                <div style={{ height: 32, margin: 16, background: 'rgba(255,255,255,0.15)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {!collapsed && <span style={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>Billing School</span>}
                    {collapsed && <UnorderedListOutlined style={{ color: '#fff' }} />}
                </div>
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[selectedKey]}
                    items={NAV_ITEMS}
                    onClick={({ key }) => navigate(key)}
                />
            </Sider>
            <Layout>
                <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', alignItems: 'center' }}>
                    <span style={{ fontSize: 18, fontWeight: 600 }}>
                        {NAV_ITEMS.find(i => i.key === selectedKey)?.label}
                    </span>
                </Header>
                <Content style={{ margin: 24, padding: 24, background: '#fff', borderRadius: 8, minHeight: 360 }}>
                    <Routes>
                        <Route path="/import" element={<ImportPage />} />
                        <Route path="/billing" element={<BillingPage />} />
                        <Route path="/summary" element={<SummaryPage />} />
                        <Route path="/summary/:phoneNumber" element={<DetailsPage />} />
                        <Route path="*" element={<Navigate to="/import" replace />} />
                    </Routes>
                </Content>
            </Layout>
        </Layout>
    );
};

const App: React.FC = () => (
    <BrowserRouter>
        <AppLayout />
    </BrowserRouter>
);

export default App;
