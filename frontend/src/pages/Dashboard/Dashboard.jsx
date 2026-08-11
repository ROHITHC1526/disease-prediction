import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Typography, Spin } from 'antd';
import { 
  HeartOutlined, 
  ExperimentOutlined, 
  FileSearchOutlined, 
  LineChartOutlined 
} from '@ant-design/icons';
import { Pie, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title as ChartTitle,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import api from '../../api/axios';
import { motion } from 'framer-motion';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ChartTitle,
  Tooltip,
  Legend,
  ArcElement
);

const { Title, Text } = Typography;

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/dashboard');
        setStats(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}><Spin size="large" /></div>;
  }

  const pieData = {
    labels: ['Heart Disease', 'Diabetes', 'Breast Cancer'],
    datasets: [
      {
        data: [
          stats?.disease_breakdown?.['Heart Disease'] || 0,
          stats?.disease_breakdown?.['Diabetes'] || 0,
          stats?.disease_breakdown?.['Breast Cancer'] || 0,
        ],
        backgroundColor: [
          'rgba(229, 62, 62, 0.8)', // Medical Red
          'rgba(49, 130, 206, 0.8)', // Blue
          'rgba(213, 63, 140, 0.8)', // Pink
        ],
        borderColor: [
          'rgba(229, 62, 62, 1)',
          'rgba(49, 130, 206, 1)',
          'rgba(213, 63, 140, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: ['Low', 'Medium', 'High'],
    datasets: [
      {
        label: 'Risk Distribution',
        data: [
          stats?.risk_breakdown?.['Low'] || 0,
          stats?.risk_breakdown?.['Medium'] || 0,
          stats?.risk_breakdown?.['High'] || 0,
        ],
        backgroundColor: [
          'rgba(72, 187, 120, 0.8)', // Green
          'rgba(236, 201, 75, 0.8)', // Yellow
          'rgba(229, 62, 62, 0.8)', // Red
        ],
      },
    ],
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div style={{ marginBottom: '24px' }}>
        <Title level={2} style={{ margin: 0 }}>Analytics Dashboard</Title>
        <Text type="secondary">Overview of your AI predictions and health metrics.</Text>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="glass-card" style={{ borderRadius: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ background: '#e2e8f0', padding: '12px', borderRadius: '8px', marginRight: '16px' }}>
                <LineChartOutlined style={{ fontSize: '24px', color: '#4a5568' }} />
              </div>
              <div>
                <Text type="secondary">Total Predictions</Text>
                <Title level={3} style={{ margin: 0 }}>{stats?.total_predictions || 0}</Title>
              </div>
            </div>
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="glass-card" style={{ borderRadius: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ background: '#fed7d7', padding: '12px', borderRadius: '8px', marginRight: '16px' }}>
                <HeartOutlined style={{ fontSize: '24px', color: '#e53e3e' }} />
              </div>
              <div>
                <Text type="secondary">Heart</Text>
                <Title level={3} style={{ margin: 0 }}>{stats?.disease_breakdown?.['Heart Disease'] || 0}</Title>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="glass-card" style={{ borderRadius: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ background: '#bee3f8', padding: '12px', borderRadius: '8px', marginRight: '16px' }}>
                <ExperimentOutlined style={{ fontSize: '24px', color: '#3182ce' }} />
              </div>
              <div>
                <Text type="secondary">Diabetes</Text>
                <Title level={3} style={{ margin: 0 }}>{stats?.disease_breakdown?.['Diabetes'] || 0}</Title>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="glass-card" style={{ borderRadius: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ background: '#fbb6ce', padding: '12px', borderRadius: '8px', marginRight: '16px' }}>
                <FileSearchOutlined style={{ fontSize: '24px', color: '#d53f8c' }} />
              </div>
              <div>
                <Text type="secondary">Cancer</Text>
                <Title level={3} style={{ margin: 0 }}>{stats?.disease_breakdown?.['Breast Cancer'] || 0}</Title>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: '24px' }}>
        <Col xs={24} md={12}>
          <Card title="Predictions Breakdown" bordered={false} className="glass-card" style={{ borderRadius: '12px' }}>
            <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
              <Pie data={pieData} options={{ maintainAspectRatio: false }} />
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="Risk Level Distribution" bordered={false} className="glass-card" style={{ borderRadius: '12px' }}>
            <div style={{ height: '300px' }}>
              <Bar data={barData} options={{ maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }} />
            </div>
          </Card>
        </Col>
      </Row>
    </motion.div>
  );
};

export default Dashboard;
