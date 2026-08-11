import React, { useState } from 'react';
import { Form, InputNumber, Button, Card, Typography, Row, Col, message } from 'antd';
import { FileSearchOutlined } from '@ant-design/icons';
import api from '../../api/axios';
import PredictionResult from '../../components/PredictionResult';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;

const CancerPrediction = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const onFinish = async (values) => {
    setLoading(true);
    setResult(null);
    try {
      const response = await api.post('/predict/cancer', values);
      setResult(response.data);
      message.success('Prediction completed successfully');
    } catch (error) {
      message.error(error.response?.data?.detail || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  // The 30 features from the dataset.
  const featureNames = [
    'radius_mean', 'texture_mean', 'perimeter_mean', 'area_mean', 'smoothness_mean', 'compactness_mean', 'concavity_mean', 'concave points_mean', 'symmetry_mean', 'fractal_dimension_mean',
    'radius_se', 'texture_se', 'perimeter_se', 'area_se', 'smoothness_se', 'compactness_se', 'concavity_se', 'concave points_se', 'symmetry_se', 'fractal_dimension_se',
    'radius_worst', 'texture_worst', 'perimeter_worst', 'area_worst', 'smoothness_worst', 'compactness_worst', 'concavity_worst', 'concave points_worst', 'symmetry_worst', 'fractal_dimension_worst'
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <FileSearchOutlined style={{ fontSize: '32px', color: '#d53f8c' }} />
        <div>
          <Title level={2} style={{ margin: 0 }}>Breast Cancer Assessment</Title>
          <Text type="secondary">Enter cell nucleus characteristics to predict tumor malignancy.</Text>
        </div>
      </div>

      <Card bordered={false} className="glass-card" style={{ borderRadius: '12px' }}>
        <Form layout="vertical" onFinish={onFinish} requiredMark={true}>
          <Row gutter={16}>
            {featureNames.map((name) => (
              <Col xs={24} md={8} lg={6} key={name}>
                <Form.Item label={name.replace(/_/g, ' ')} name={name} rules={[{ required: true }]}>
                  <InputNumber style={{ width: '100%' }} size="large" step="0.001" />
                </Form.Item>
              </Col>
            ))}
          </Row>
          <div style={{ marginTop: '24px', textAlign: 'right' }}>
            <Button type="primary" htmlType="submit" size="large" loading={loading} style={{ padding: '0 40px', borderRadius: '8px' }}>
              Run Prediction Model
            </Button>
          </div>
        </Form>
      </Card>

      <PredictionResult result={result} />
    </motion.div>
  );
};

export default CancerPrediction;
