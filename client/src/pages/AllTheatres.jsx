import { useEffect } from 'react';
import { Alert, Button, Card, Col, Empty, Row, Spin } from 'antd';
import { fetchTheatres } from '../lib/apis';
import { Link } from 'react-router';
import useHttp from '../hooks/useHttp';

const AllTheatres = () => {
    const { data, isLoading, error, sendRequest } = useHttp(fetchTheatres, true);

    useEffect(() => {
        sendRequest();
    }, []);

    const theatres = data?.theatres || [];

    return (
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                <h1>All Theatres</h1>
                <Button onClick={() => sendRequest()} disabled={isLoading}>Refresh</Button>
            </div>
            {isLoading && <div role="status" style={{ padding: 40, textAlign: 'center' }}><Spin /> Loading theatres...</div>}
            {error && <Alert type="error" title="Unable to load theatres" description={error} showIcon
                action={<Button onClick={() => sendRequest()}>Retry</Button>} />}
            {!isLoading && !error && (
                theatres.length === 0 ? <Empty description="No theatres have been created yet" /> : (
                    <Row gutter={[16, 16]}>
                        {theatres.map(theatre => (
                            <Col key={theatre._id} xs={24} md={12} lg={8}>
                                <Link to={`/theatres/${theatre._id}`} style={{ display: 'block', height: '100%' }}>
                                <Card hoverable title={theatre.name} style={{ height: '100%' }}>
                                    <p><strong>Address:</strong> {theatre.address || 'Not provided'}</p>
                                    <p><strong>Seating capacity:</strong> {theatre.capacity ?? 'Not provided'}</p>
                                    <p><strong>Contact number:</strong> {theatre.contactNo ?? 'Not provided'}</p>
                                </Card>
                                </Link>
                            </Col>
                        ))}
                    </Row>
                )
            )}
        </div>
    );
};

export default AllTheatres;
