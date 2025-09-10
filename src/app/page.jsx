"use client"

import React from 'react';
import { Form, Input, Select, Button, message, DatePicker, Radio } from 'antd';
import { SmileOutlined, CheckCircleOutlined } from '@ant-design/icons';

const { Option } = Select;

const App = () => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    message.success({
      content: 'Pendaftaran berhasil!',
      icon: <CheckCircleOutlined style={{ color: '#87d068' }} />,
    });
    console.log('Nilai yang diterima:', values);
    form.resetFields();
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Gagal:', errorInfo);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      fontFamily: 'sans-serif',

      background: 'linear-gradient(to right, #ff7e5f, #feb47b, #86a8e7, #91eac6)',
      backgroundSize: '400% 400%',
      animation: 'colorChange 15s ease infinite'
    }}>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/antd/4.24.15/antd.min.css" />
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        padding: '2.5rem',
        borderRadius: '2rem',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        width: '100%',
        maxWidth: '40rem',
        border: '1px solid #f0f0f0',
        backdropFilter: 'blur(5px)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <SmileOutlined id="bouncing-icon" style={{ fontSize: '3rem', color: '#6a1b9a', marginBottom: '0.5rem' }} />
          <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#4a148c', letterSpacing: '0.05em' }}>
            Pendaftaran Siswa
          </h1>
          <p style={{ color: '#9c27b0', marginTop: '0.5rem', fontSize: '1rem' }}>
            Silakan isi formulir untuk mendaftar di tahun ajaran baru!
          </p>
        </div>
        <Form
          form={form}
          name="student_registration_form"
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
          size="large"
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          <Form.Item
            label={<span style={{ fontWeight: 600, color: '#374151' }}>Nama Lengkap</span>}
            name="fullName"
            rules={[
              { required: true, message: 'Silakan masukkan Nama Lengkap Anda!' },
            ]}
          >
            <Input
              placeholder="Nama Lengkap Anda"
              style={{ borderRadius: '0.75rem' }}
            />
          </Form.Item>

          <Form.Item
            label={<span style={{ fontWeight: 600, color: '#374151' }}>Email</span>}
            name="email"
            rules={[
              { required: true, message: 'Silakan masukkan Email Anda!' },
              { type: 'email', message: 'Input bukan E-mail yang valid!' },
            ]}
          >
            <Input
              placeholder="email.anda@contoh.com"
              style={{ borderRadius: '0.75rem' }}
            />
          </Form.Item>

          <Form.Item
            label={<span style={{ fontWeight: 600, color: '#374151' }}>Tanggal Lahir</span>}
            name="dateOfBirth"
            rules={[
              { required: true, message: 'Silakan pilih Tanggal Lahir Anda!' },
            ]}
          >
            <DatePicker
              style={{ width: '100%', borderRadius: '0.75rem' }}
              placeholder="Pilih Tanggal Lahir"
            />
          </Form.Item>

          <Form.Item
            label={<span style={{ fontWeight: 600, color: '#374151' }}>Jenis Kelamin</span>}
            name="gender"
            rules={[
              { required: true, message: 'Silakan pilih Jenis Kelamin Anda!' },
            ]}
          >
            <Radio.Group style={{ width: '100%', display: 'flex', justifyContent: 'space-around' }}>
              <Radio value="male">Laki-laki</Radio>
              <Radio value="female">Perempuan</Radio>
            </Radio.Group>
          </Form.Item>

          <Form.Item
            label={<span style={{ fontWeight: 600, color: '#374151' }}>Kelas</span>}
            name="grade"
            rules={[
              { required: true, message: 'Silakan pilih Kelas Anda!' },
            ]}
          >
            <Select
              placeholder="Pilih Kelas Anda"
              style={{ borderRadius: '0.75rem' }}
            >
              <Option value="X">X</Option>
              <Option value="XI">XI</Option>
              <Option value="XII">XII</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label={<span style={{ fontWeight: 600, color: '#374151' }}>Kegiatan Ekstrakurikuler</span>}
            name="activity"
            rules={[
              { required: true, message: 'Silakan pilih Kegiatan Ekstrakurikuler!' },
            ]}
          >
            <Select
              placeholder="Pilih Kegiatan"
              style={{ borderRadius: '0.75rem' }}
            >
              <Option value="basketball">Bola Basket</Option>
              <Option value="futsal">Futsal</Option>
              <Option value="music">Musik</Option>
              <Option value="flag_raising_team">Tim Paskibraka</Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              style={{
                width: '100%',
                backgroundColor: '#9c27b0',
                borderColor: '#9c27b0',
                color: 'white',
                fontWeight: 'bold',
                padding: '0.75rem',
                height: 'auto',
                borderRadius: '9999px',
                marginTop: '0.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                transition: 'all 0.3s ease-in-out',
                transform: 'scale(1)',
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              Daftar
            </Button>
          </Form.Item>
        </Form>
      </div>
      <style>
        {`
          @keyframes bounce {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-5px);
            }
          }
          #bouncing-icon {
            animation: bounce 1s ease-in-out infinite;
          }

          @keyframes colorChange {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </div>
  );
};

export default App;
