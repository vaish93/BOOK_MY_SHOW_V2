import { Alert, Button, Card, Form, Input } from 'antd';
import { Link } from 'react-router';
import { requestPasswordReset } from '../lib/apis';
import useHttp from '../hooks/useHttp';

const ForgotPassword = () => {
    const { data, error, isLoading, sendRequest } = useHttp(requestPasswordReset);

    const onFinish = ({ email }) => sendRequest(email);

    return (
        <div style={{ maxWidth: 400, margin: '40px auto', padding: '0 16px' }}>
            <Card title="Forgot password">
                {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 16 }} />}
                {data ? (
                    <>
                        <Alert type="success" showIcon message="Check your email for a password reset link." />
                        <div style={{ textAlign: 'center', marginTop: 16 }}><Link to="/signin">Back to sign in</Link></div>
                    </>
                ) : (
                    <>
                        <p>Enter the email address associated with your account and we’ll send you a reset link.</p>
                        <Form layout="vertical" onFinish={onFinish} disabled={isLoading}>
                            <Form.Item name="email" label="Email" rules={[
                                { required: true, message: 'Please enter your email' },
                                { type: 'email', message: 'Please enter a valid email' },
                            ]}>
                                <Input type="email" autoComplete="email" placeholder="Enter your email" />
                            </Form.Item>
                            <Button type="primary" htmlType="submit" block loading={isLoading}>Send reset link</Button>
                        </Form>
                    </>
                )}
            </Card>
        </div>
    );
};

export default ForgotPassword;
