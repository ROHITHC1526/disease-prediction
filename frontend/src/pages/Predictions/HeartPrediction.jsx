import React, { useState } from 'react';
import { Form, InputNumber, Button, Card, Typography, Row, Col, Select, message } from 'antd';
import { HeartOutlined } from '@ant-design/icons';
import api from '../../api/axios';
import PredictionResult from '../../components/PredictionResult';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;
const { Option } = Select;

const HeartPrediction = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const onFinish = async (values) => {
    setLoading(true);
    setResult(null);
    try {
      const response = await api.post('/predict/heart', values);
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
        <HeartOutlined style={{ fontSize: '32px', color: '#e53e3e' }} />
        <div>
          <Title level={2} style={{ margin: 0 }}>Heart Disease Assessment</Title>
          <Text type="secondary">Enter clinical parameters to predict heart disease risk.</Text>
        </div>
      </div>

      <Card bordered={false} className="glass-card" style={{ borderRadius: '12px' }}>
        <Form layout="vertical" onFinish={onFinish} requiredMark={true}>
          <Row gutter={16}>
            <Col xs={24} md={8}>
              <Form.Item label="Age" name="age" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} size="large" min={1} max={120} />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Sex" name="sex" rules={[{ required: true }]}>
                <Select size="large">
                  <Option value={1}>Male</Option>
                  <Option value={0}>Female</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Chest Pain Type (cp)" name="cp" rules={[{ required: true }]}>
                <Select size="large">
                  <Option value={0}>Typical Angina</Option>
                  <Option value={1}>Atypical Angina</Option>
                  <Option value={2}>Non-anginal Pain</Option>
                  <Option value={3}>Asymptomatic</Option>
                </Select>
              </Form.Item>
            </Col>
            
            <Col xs={24} md={8}>
              <Form.Item label="Resting Blood Pressure (trestbps)" name="trestbps" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} size="large" />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Cholesterol (chol) in mg/dl" name="chol" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} size="large" />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Fasting Blood Sugar > 120 mg/dl (fbs)" name="fbs" rules={[{ required: true }]}>
                <Select size="large">
                  <Option value={1}>True</Option>
                  <Option value={0}>False</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label="Resting ECG (restecg)" name="restecg" rules={[{ required: true }]}>
                <Select size="large">
                  <Option value={0}>Normal</Option>
                  <Option value={1}>ST-T Wave Abnormality</Option>
                  <Option value={2}>Left Ventricular Hypertrophy</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Max Heart Rate Achieved (thalach)" name="thalach" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} size="large" />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Exercise Induced Angina (exang)" name="exang" rules={[{ required: true }]}>
                <Select size="large">
                  <Option value={1}>Yes</Option>
                  <Option value={0}>No</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label="ST Depression (oldpeak)" name="oldpeak" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} size="large" step="0.1" />
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Slope of Peak Exercise ST Segment" name="slope" rules={[{ required: true }]}>
                <Select size="large">
                  <Option value={0}>Upsloping</Option>
                  <Option value={1}>Flat</Option>
                  <Option value={2}>Downsloping</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} md={8}>
              <Form.Item label="Number of Major Vessels (ca)" name="ca" rules={[{ required: true }]}>
                <InputNumber style={{ width: '100%' }} size="large" min={0} max={4} />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label="Thalassemia (thal)" name="thal" rules={[{ required: true }]}>
                <Select size="large">
                  <Option value={0}>Normal</Option>
                  <Option value={1}>Fixed Defect</Option>
                  <Option value={2}>Reversable Defect</Option>
                  <Option value={3}>Other</Option>
                </Select>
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

export default HeartPrediction;
