import { useEffect } from 'react';
import { Alert, Button, Card, Form, Input, message } from 'antd';
import { Link, useSearchParams } from 'react-router';
import { resetPassword } from '../lib/apis';
import useHttp from '../hooks/useHttp';

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const { data, error, isLoading, sendRequest } = useHttp(resetPassword);

    useEffect(() => {
        if (data) message.success('Password reset successfully.');
    }, [data]);

    const onFinish = ({ password }) => sendRequest({ password, token });

    return (
        <div style={{ maxWidth: 400, margin: '40px auto', padding: '0 16px' }}>
            <Card title="Reset password">
                {!token ? (
                    <Alert type="error" showIcon message="This reset link is missing its token." description={<Link to="/forgot-password">Request a new reset link</Link>} />
                ) : data ? (
                    <>
                        <Alert type="success" showIcon message="Your password has been reset." />
                        <div style={{ textAlign: 'center', marginTop: 16 }}><Link to="/signin">Sign in</Link></div>
                    </>
                ) : (
                    <>
                    {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 16 }} />}
                    <Form layout="vertical" onFinish={onFinish} disabled={isLoading}>
                        <Form.Item name="password" label="New password" rules={[
                            { required: true, message: 'Please enter a new password' },
                            { min: 8, message: 'Password must be at least 8 characters' },
                        ]}>
                            <Input.Password autoComplete="new-password" placeholder="Enter a new password" />
                        </Form.Item>
                        <Form.Item name="confirmPassword" label="Confirm password" dependencies={['password']} rules={[
                            { required: true, message: 'Please confirm your password' },
                            ({ getFieldValue }) => ({
                                validator(_, value) {
                                    if (!value || getFieldValue('password') === value) return Promise.resolve();
                                    return Promise.reject(new Error('The passwords do not match'));
                                },
                            }),
                        ]}>
                            <Input.Password autoComplete="new-password" placeholder="Confirm your new password" />
                        </Form.Item>
                        <Button type="primary" htmlType="submit" block loading={isLoading}>Reset password</Button>
                    </Form>
                    </>
                )}
            </Card>
        </div>
    );
};

export default ResetPassword;
