import React, { useState } from 'react';
import { Form, InputNumber, Button, Card, Typography, Row, Col, Select, message } from 'antd';
import { ExperimentOutlined } from '@ant-design/icons';
import api from '../../api/axios';
import PredictionResult from '../../components/PredictionResult';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;
const { Option } = Select;

const DiabetesPrediction = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const onFinish = async (values) => {
    setLoading(true);
    setResult(null);
    try {
      const response = await api.post('/predict/diabetes', values);
      setResult(response.data);
      message.success('Prediction completed successfully');
    } catch (error) {
      message.error(error.response?.data?.detail || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <ExperimentOutlined style={{ fontSize: '32px', color: '#3182ce' }} />
        <div>
          <Title level={2} style={{ margin: 0 }}>Diabetes Risk Assessment</Title>
          <Text type="secondary">Enter clinical parameters to predict diabetes risk.</Text>
        </div>
      </div>

      <Card bordered={false} className="glass-card" style={{ borderRadius: '12px' }}>
        <Form layout="vertical" onFinish={onFinish} requiredMark={true}>
          <Row gutter={16}>
            <Col xs={24} md={8}>
              <Form.Item label="Gender" name="gender" rules={[{ required: true }]}>
                <Select size="large">
                  <Option value="Female">Female</Option>
                  <Option value="Male">Male</Option>
                  <Option value="Other">Other</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Age" name="age" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} size="large" min={1} max={120} />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Hypertension" name="hypertension" rules={[{ required: true }]}>
                <Select size="large">
                  <Option value={1}>Yes</Option>
                  <Option value={0}>No</Option>
                </Select>
              </Form.Item>
            </Col>
            
            <Col xs={24} md={8}>
              <Form.Item label="Heart Disease" name="heart_disease" rules={[{ required: true }]}>
                <Select size="large">
                  <Option value={1}>Yes</Option>
                  <Option value={0}>No</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Smoking History" name="smoking_history" rules={[{ required: true }]}>
                <Select size="large">
                  <Option value="never">Never</Option>
                  <Option value="current">Current</Option>
                  <Option value="former">Former</Option>
                  <Option value="ever">Ever</Option>
                  <Option value="not current">Not Current</Option>
                  <Option value="No Info">No Info</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="BMI" name="bmi" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} size="large" step="0.1" />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item label="HbA1c Level" name="HbA1c_level" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} size="large" step="0.1" />
              </Form.Item>
            </Col>
            <Col xs={24} md={12}>
              <Form.Item label="Blood Glucose Level" name="blood_glucose_level" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} size="large" />
              </Form.Item>
            </Col>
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

export default DiabetesPrediction;
