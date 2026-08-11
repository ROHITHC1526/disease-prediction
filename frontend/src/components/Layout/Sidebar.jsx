import React from 'react';
import { Layout, Menu } from 'antd';
import { 
  DashboardOutlined, 
  HeartOutlined, 
  ExperimentOutlined, 
  FileSearchOutlined, 
  HistoryOutlined, 
  UserOutlined,
  SettingOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const { Sider } = Layout;

const Sidebar = ({ collapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const handleMenuClick = ({ key }) => {
    if (key === 'logout') {
      logout();
      navigate('/login');
    } else {
      navigate(key);
    }
  };

  const menuItems = [
    { key: '/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '/predict/heart', icon: <HeartOutlined style={{ color: '#e53e3e' }} />, label: 'Heart Disease' },
    { key: '/predict/diabetes', icon: <ExperimentOutlined style={{ color: '#3182ce' }} />, label: 'Diabetes' },
    { key: '/predict/cancer', icon: <FileSearchOutlined style={{ color: '#d53f8c' }} />, label: 'Breast Cancer' },
    { key: '/history', icon: <HistoryOutlined />, label: 'History' },
    { key: '/profile', icon: <UserOutlined />, label: 'Profile' },
    { key: '/settings', icon: <SettingOutlined />, label: 'Settings' },
    { key: 'logout', icon: <LogoutOutlined />, label: 'Logout' },
  ];

  return (
    <Sider trigger={null} collapsible collapsed={collapsed} theme="light" style={{ minHeight: '100vh', boxShadow: '2px 0 8px 0 rgba(29,35,41,.05)' }}>
      <div style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
        <div style={{ 
          width: '32px', 
          height: '32px', 
          background: 'linear-gradient(135deg, #e53e3e 0%, #c53030 100%)', 
          borderRadius: '50% 50% 50% 0',
          transform: 'rotate(-45deg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: collapsed ? '0' : '12px'
        }}>
        </div>
        {!collapsed && <span style={{ fontSize: '18px', fontWeight: '700', color: '#2d3748' }}>Global Health AI</span>}
      </div>
      <Menu
        theme="light"
        mode="inline"
        selectedKeys={[location.pathname]}
        onClick={handleMenuClick}
        items={menuItems}
        style={{ borderRight: 0 }}
      />
    </Sider>
  );
};

export default Sidebar;
