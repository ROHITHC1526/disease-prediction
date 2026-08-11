import React from 'react';
import { Button, Typography, Row, Col, Card } from 'antd';
import { HeartOutlined, ExperimentOutlined, FileSearchOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const { Title, Paragraph } = Typography;

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', overflow: 'hidden' }} className="red-gradient-bg">
      {/* Navbar */}
      <div style={{ padding: '24px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ 
            width: '40px', height: '40px', 
            background: 'linear-gradient(135deg, #e53e3e 0%, #9b2c2c 100%)', 
            borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)' 
          }} />
          <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a202c' }}>Global Health AI</span>
        </div>
        <div style={{ gap: '16px', display: 'flex' }}>
          <Button type="text" onClick={() => navigate('/login')} style={{ fontSize: '16px', fontWeight: '500' }}>Login</Button>
          <Button type="primary" size="large" onClick={() => navigate('/register')} style={{ borderRadius: '24px' }}>Get Started</Button>
        </div>
      </div>

      {/* Hero Section */}
      <div style={{ padding: '80px 48px', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <Title style={{ fontSize: '64px', fontWeight: '800', color: '#1a202c', marginBottom: '24px' }}>
            Predicting Disease with <br/><span style={{ color: '#e53e3e' }}>Precision AI</span>
          </Title>
          <Paragraph style={{ fontSize: '20px', color: '#4a5568', maxWidth: '700px', margin: '0 auto 40px auto' }}>
            Empower your health decisions using advanced machine learning models trained on vast clinical datasets to predict risks for Heart Disease, Diabetes, and Breast Cancer.
          </Paragraph>
          <Button 
            type="primary" 
            size="large" 
            className="pulse-button"
            icon={<ArrowRightOutlined />} 
            onClick={() => navigate('/register')}
            style={{ height: '60px', padding: '0 40px', fontSize: '18px', borderRadius: '30px', fontWeight: '600' }}
          >
            Start Free Assessment
          </Button>
        </motion.div>

        {/* Feature Cards */}
        <Row gutter={[32, 32]} style={{ marginTop: '100px' }}>
          <Col xs={24} md={8}>
            <motion.div whileHover={{ y: -10 }} transition={{ type: 'spring', stiffness: 300 }}>
              <Card className="glass-card" bordered={false} style={{ padding: '24px', textAlign: 'left' }}>
                <HeartOutlined style={{ fontSize: '48px', color: '#e53e3e', marginBottom: '24px' }} />
                <Title level={3}>Heart Disease</Title>
                <Paragraph style={{ fontSize: '16px', color: '#718096' }}>Analyze cardiovascular risk factors including cholesterol, blood pressure, and ECG results with high accuracy.</Paragraph>
              </Card>
            </motion.div>
          </Col>
          <Col xs={24} md={8}>
            <motion.div whileHover={{ y: -10 }} transition={{ type: 'spring', stiffness: 300 }}>
              <Card className="glass-card" bordered={false} style={{ padding: '24px', textAlign: 'left' }}>
                <ExperimentOutlined style={{ fontSize: '48px', color: '#3182ce', marginBottom: '24px' }} />
                <Title level={3}>Diabetes Prediction</Title>
                <Paragraph style={{ fontSize: '16px', color: '#718096' }}>Evaluate HbA1c, glucose levels, and lifestyle factors to predict early onset of diabetes type 2.</Paragraph>
              </Card>
            </motion.div>
          </Col>
          <Col xs={24} md={8}>
            <motion.div whileHover={{ y: -10 }} transition={{ type: 'spring', stiffness: 300 }}>
              <Card className="glass-card" bordered={false} style={{ padding: '24px', textAlign: 'left' }}>
                <FileSearchOutlined style={{ fontSize: '48px', color: '#d53f8c', marginBottom: '24px' }} />
                <Title level={3}>Breast Cancer</Title>
                <Paragraph style={{ fontSize: '16px', color: '#718096' }}>Utilize cell nucleus characteristics from FNA diagnostic tests to classify malignant and benign tumors.</Paragraph>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default LandingPage;
