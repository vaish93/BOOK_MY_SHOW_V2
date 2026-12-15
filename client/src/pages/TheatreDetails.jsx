import { useEffect } from 'react';
import { Alert, Button, Card, Descriptions, Form, Input, InputNumber, Select, Spin } from 'antd';
import { Link, useParams } from 'react-router';
import { createScreening, fetchMovies, fetchTheatreDetails } from '../lib/apis';
import useHttp from '../hooks/useHttp';

const parseTimes = value => [...new Set(value.split(',').map(time => time.trim()))];
const validTime = /^([01]\d|2[0-3]):[0-5]\d$/;

const TheatreDetailsContent = ({ id }) => {
    const [form] = Form.useForm();
    const { data, isLoading, error, sendRequest } = useHttp(fetchTheatreDetails, true);
    const { data: movies, isLoading: moviesLoading, error: moviesError, sendRequest: loadMovies } = useHttp(fetchMovies, true);
    const { data: createdScreening, isLoading: screeningLoading, error: screeningError, sendRequest: submitScreening } = useHttp(createScreening);

    useEffect(() => {
        sendRequest(id);
    }, [id, sendRequest]);

    useEffect(() => {
        loadMovies();
    }, [loadMovies]);

    useEffect(() => {
        if (createdScreening) form.resetFields();
    }, [createdScreening, form]);

    const onFinish = values => submitScreening({
        theatreId: id,
        movieId: values.movieId,
        price: values.price,
        showTimings: parseTimes(values.showTimings),
        showDate: values.showDate,
    });

    const theatre = data?.theatre;
    const movieList = Array.isArray(movies) ? movies : [];

    return (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
            <Link to="/theatres">← Back to theatres</Link>
            <h1>{theatre?.name || 'Theatre details'}</h1>
            {isLoading && <div role="status" style={{ padding: 40, textAlign: 'center' }}><Spin /> Loading theatre details...</div>}
            {error && <Alert type="error" title="Unable to load theatre details" description={error} showIcon
                action={<Button onClick={() => sendRequest(id)}>Retry</Button>} />}
            {theatre && (
                <Card>
                    <Descriptions bordered column={1} items={[
                        { key: 'name', label: 'Name', children: theatre.name || 'Not provided' },
                        { key: 'address', label: 'Address', children: theatre.address || 'Not provided' },
                        { key: 'capacity', label: 'Seating capacity', children: theatre.capacity ?? 'Not provided' },
                        { key: 'contact', label: 'Contact number', children: theatre.contactNo ?? 'Not provided' },
                    ]} />
                </Card>
            )}
            {theatre && (
                <Card title="Create screening" style={{ marginTop: 24 }}>
                    {createdScreening && <Alert type="success" title="Screening created successfully" showIcon style={{ marginBottom: 16 }} />}
                    {moviesError && <Alert type="error" title="Unable to load movies" description={moviesError} showIcon
                        action={<Button onClick={loadMovies}>Retry</Button>} style={{ marginBottom: 16 }} />}
                    {screeningError && <Alert type="error" title={screeningError} showIcon style={{ marginBottom: 16 }} />}
                    {!moviesLoading && !moviesError && movieList.length === 0 && (
                        <Alert type="info" title="No movies available. Add a movie before creating a screening." style={{ marginBottom: 16 }} />
                    )}
                    <Form form={form} layout="vertical" onFinish={onFinish}
                        disabled={screeningLoading || moviesLoading || !!moviesError || movieList.length === 0}>
                        <Form.Item name="movieId" label="Movie" rules={[{ required: true, message: 'Select a movie' }]}>
                            <Select placeholder="Select a movie" loading={moviesLoading}
                                options={movieList.map(movie => ({ value: movie._id, label: movie.title }))} />
                        </Form.Item>
                        <Form.Item name="showDate" label="Screening date" rules={[{ required: true, message: 'Select a screening date' }]}>
                        <Input type="date" />
                        </Form.Item>
                        <Form.Item name="price" label="Ticket price" rules={[
                            { required: true, message: 'Enter a ticket price' },
                            { type: 'number', min: 0, message: 'Price must be zero or greater' },
                        ]}>
                            <InputNumber min={0} precision={2} placeholder="Enter ticket price" style={{ width: '100%' }} />
                        </Form.Item>
                        <Form.Item name="showTimings" label="Show times" extra="Use 24-hour times separated by commas, e.g. 15:00, 18:00, 21:30."
                            rules={[
                                { required: true, whitespace: true, message: 'Enter at least one show time' },
                                { validator: (_, value) => !value || parseTimes(value).every(time => validTime.test(time))
                                    ? Promise.resolve() : Promise.reject(new Error('Use valid HH:mm times, e.g. 15:00, 18:00')) },
                            ]}>
                            <Input placeholder="15:00, 18:00, 21:30" />
                        </Form.Item>
                        <Button type="primary" htmlType="submit" loading={screeningLoading}>Create screening</Button>
                    </Form>
                </Card>
            )}
        </div>
    );
};

export default function TheatreDetails() {
    const { id } = useParams();
    return <TheatreDetailsContent key={id} id={id} />;
}
