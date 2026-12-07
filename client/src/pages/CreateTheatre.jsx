import { useEffect } from 'react';
import { Alert, Button, Card, Form, Input, InputNumber, message } from 'antd';
import { useNavigate } from 'react-router';
import { createTheatre } from '../lib/apis';
import useHttp from '../hooks/useHttp';

const CreateTheatre = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const { data, error, isLoading, sendRequest } = useHttp(createTheatre,false);

    useEffect(() => {
        if (data) {
            message.success('Theatre created successfully');
            form.resetFields();
            navigate('/');
        }
    }, [data, form, navigate]);

    const onFinish = (values) => {
        sendRequest({
            ...values,
            name: values.name.trim(),
            address: values.address.trim(),
        });
    };

    return (
        <div style={{ maxWidth: 500, margin: '40px auto', padding: '0 16px' }}>
            <Card title="Create Theatre">
                {error && <Alert type="error" title={error} showIcon style={{ marginBottom: 16 }} />}
                <Form form={form} layout="vertical" onFinish={onFinish} disabled={isLoading}>
                    <Form.Item name="name" label="Theatre name" rules={[
                        { required: true, whitespace: true, message: 'Please enter the theatre name' },
                    ]}>
                        <Input placeholder="Enter theatre name" />
                    </Form.Item>
                    <Form.Item name="address" label="Address" rules={[
                        { required: true, whitespace: true, message: 'Please enter the address' },
                    ]}>
                        <Input.TextArea rows={3} placeholder="Enter theatre address" />
                    </Form.Item>
                    <Form.Item name="capacity" label="Seating capacity" rules={[
                        { required: true, message: 'Please enter the seating capacity' },
                        { type: 'integer', min: 1, max: Number.MAX_SAFE_INTEGER, message: 'Enter a positive whole number' },
                    ]}>
                        <InputNumber min={1} style={{ width: '100%' }} placeholder="Enter number of seats" />
                    </Form.Item>
                    <Form.Item name="contactNo" label="Contact number" rules={[
                        { required: true, message: 'Please enter the contact number' },
                        { pattern: /^\d{10}$/, message: 'Enter a 10-digit contact number' },
                    ]}>
                        <Input type="tel" inputMode="numeric" maxLength={10} placeholder="Enter contact number" />
                    </Form.Item>
                    <Button type="primary" htmlType="submit" loading={isLoading} block>
                        Create Theatre
                    </Button>
                </Form>
            </Card>
        </div>
    );
};

export default CreateTheatre;
