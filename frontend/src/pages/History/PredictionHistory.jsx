import React, { useEffect, useState } from 'react';
import { Table, Button, Space, Tag, Popconfirm, message, Typography } from 'antd';
import { DeleteOutlined, DownloadOutlined, HistoryOutlined } from '@ant-design/icons';
import api from '../../api/axios';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;

const PredictionHistory = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await api.get('/history');
      setData(response.data);
    } catch (error) {
      console.error(error);
      message.error("Failed to load history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/history/${id}`);
      message.success('Record deleted');
      fetchHistory();
    } catch (error) {
      message.error("Delete failed");
    }
  };

  const downloadReport = async (id) => {
    try {
      const response = await api.post(`/report/pdf/${id}`, {}, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `report_${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      message.error("Failed to generate report");
    }
  };

  const columns = [
    {
      title: 'Date',
      dataIndex: 'prediction_time',
      key: 'prediction_time',
      render: (text) => new Date(text).toLocaleString(),
      sorter: (a, b) => new Date(a.prediction_time) - new Date(b.prediction_time),
    },
    {
      title: 'Disease',
      dataIndex: 'disease',
      key: 'disease',
      filters: [
        { text: 'Heart Disease', value: 'Heart Disease' },
        { text: 'Diabetes', value: 'Diabetes' },
        { text: 'Breast Cancer', value: 'Breast Cancer' },
      ],
      onFilter: (value, record) => record.disease.includes(value),
    },
    {
      title: 'Prediction',
      dataIndex: 'prediction',
      key: 'prediction',
      render: (text) => (
        <Tag color={text === 'Positive' || text === 'Malignant' ? 'red' : 'green'}>
          {text.toUpperCase()}
        </Tag>
      )
    },
    {
      title: 'Confidence',
      dataIndex: 'confidence_percent',
      key: 'confidence_percent',
      render: (val) => `${val?.toFixed(1) || 0}%`
    },
    {
      title: 'Risk Level',
      dataIndex: 'risk_level',
      key: 'risk_level',
      render: (text) => (
        <Text strong style={{ color: text === 'High' ? '#e53e3e' : text === 'Medium' ? '#ecc94b' : '#48bb78' }}>
          {text}
        </Text>
      )
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button icon={<DownloadOutlined />} onClick={() => downloadReport(record.id)}>PDF</Button>
          <Popconfirm title="Delete this record?" onConfirm={() => handleDelete(record.id)} okText="Yes" cancelText="No">
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <HistoryOutlined style={{ fontSize: '32px', color: '#718096' }} />
        <div>
          <Title level={2} style={{ margin: 0 }}>Prediction History</Title>
          <Text type="secondary">Review and manage your past AI assessments.</Text>
        </div>
      </div>
      
      <div className="glass-card" style={{ padding: '24px' }}>
        <Table 
          columns={columns} 
          dataSource={data} 
          rowKey="id" 
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </div>
    </motion.div>
  );
};

export default PredictionHistory;
