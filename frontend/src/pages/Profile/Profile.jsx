import React, { useState } from 'react';
import { Card, Form, Input, Button, Typography, message, Row, Col, Avatar, Tabs, Switch } from 'antd';
import { UserOutlined, MailOutlined, CameraOutlined, LockOutlined, BgColorsOutlined } from '@ant-design/icons';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../api/axios';
import { motion } from 'framer-motion';

const { Title, Text } = Typography;

const Profile = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [form] = Form.useForm();
  const [passwordForm] = Form.useForm();
  
  // Theme state (dummy toggle for UI placeholder)
  const [darkMode, setDarkMode] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const response = await api.put('/user/profile', values);
      setUser(response.data);
      message.success('Profile updated successfully');
    } catch (error) {
      message.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const onPasswordFinish = async (values) => {
    if (values.newPassword !== values.confirmPassword) {
      return message.error('New passwords do not match');
    }
    setPasswordLoading(true);
    try {
      await api.put('/user/password', {
        current_password: values.currentPassword,
        new_password: values.newPassword
      });
      message.success('Password changed successfully');
      passwordForm.resetFields();
    } catch (error) {
      message.error(error.response?.data?.detail || 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  const items = [
    {
      key: '1',
      label: 'General',
      children: (
        <Form layout="vertical" form={form} initialValues={{ name: user?.name, avatar: user?.avatar }} onFinish={onFinish}>
          <Form.Item label="Full Name" name="name" rules={[{ required: true }]}>
            <Input size="large" prefix={<UserOutlined />} />
          </Form.Item>
          <Form.Item label="Email Address">
            <Input size="large" prefix={<MailOutlined />} value={user?.email} disabled />
          </Form.Item>
          <Form.Item label="Avatar URL" name="avatar">
            <Input size="large" prefix={<CameraOutlined />} placeholder="https://example.com/avatar.jpg" />
          </Form.Item>
          <div style={{ textAlign: 'right', marginTop: '16px' }}>
            <Button type="primary" htmlType="submit" size="large" loading={loading} style={{ borderRadius: '8px' }}>
              Save Changes
            </Button>
          </div>
        </Form>
      )
    },
    {
      key: '2',
      label: 'Security',
      children: (
        <Form layout="vertical" form={passwordForm} onFinish={onPasswordFinish}>
          <Form.Item label="Current Password" name="currentPassword" rules={[{ required: true }]}>
            <Input.Password size="large" prefix={<LockOutlined />} />
          </Form.Item>
          <Form.Item label="New Password" name="newPassword" rules={[{ required: true, min: 6 }]}>
            <Input.Password size="large" prefix={<LockOutlined />} />
          </Form.Item>
          <Form.Item label="Confirm New Password" name="confirmPassword" rules={[{ required: true }]}>
            <Input.Password size="large" prefix={<LockOutlined />} />
          </Form.Item>
          <div style={{ textAlign: 'right', marginTop: '16px' }}>
            <Button type="primary" htmlType="submit" size="large" loading={passwordLoading} style={{ borderRadius: '8px' }}>
              Change Password
            </Button>
          </div>
        </Form>
      )
    },
    {
      key: '3',
      label: 'Appearance',
      children: (
        <div style={{ padding: '16px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <Text strong style={{ fontSize: '16px' }}><BgColorsOutlined style={{ marginRight: '8px' }} />Dark Mode</Text>
              <br />
              <Text type="secondary">Switch between light and dark theme.</Text>
            </div>
            <Switch checked={darkMode} onChange={setDarkMode} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <Text strong style={{ fontSize: '16px' }}>Compact UI</Text>
              <br />
              <Text type="secondary">Reduce padding to fit more content on screen.</Text>
            </div>
            <Switch defaultChecked={false} />
          </div>
        </div>
      )
    }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div style={{ marginBottom: '24px' }}>
        <Title level={2} style={{ margin: 0 }}>Profile Settings</Title>
        <Text type="secondary">Manage your account details and preferences.</Text>
      </div>

      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <Card bordered={false} className="glass-card" style={{ textAlign: 'center', borderRadius: '12px' }}>
            <Avatar size={120} src={user?.avatar} icon={!user?.avatar && <UserOutlined />} style={{ backgroundColor: '#e53e3e', marginBottom: '16px' }} />
            <Title level={4}>{user?.name}</Title>
            <Text type="secondary">{user?.email}</Text>
            <div style={{ marginTop: '24px', padding: '16px', background: '#f7fafc', borderRadius: '8px' }}>
              <Text strong>Total Predictions</Text>
              <Title level={2} style={{ color: '#e53e3e', margin: 0 }}>{user?.prediction_count}</Title>
            </div>
          </Card>
        </Col>
        
        <Col xs={24} md={16}>
          <Card bordered={false} className="glass-card" style={{ borderRadius: '12px' }}>
            <Tabs defaultActiveKey="1" items={items} />
          </Card>
        </Col>
      </Row>
    </motion.div>
  );
};

export default Profile;
