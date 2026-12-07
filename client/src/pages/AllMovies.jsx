import React, { useEffect} from 'react';
import axios from 'axios';
import { Row, Col,Spin ,Alert} from 'antd';
import Movie from '../components/Movie';
import './AllMovies.css';
import { fetchMovies } from '../lib/apis';
import useHttp from '../hooks/useHttp';


const AllMovies = () => {
    
    const {data,error,isLoading,sendRequest} = useHttp(fetchMovies , true);

    useEffect(() => {
        sendRequest();
    }, []);

    console.log(data);

    return (
        <div 
            style={{
                padding: '16px 8px' , 
                maxWidth:1200, 
                margin: '0 auto'
            }}
        >
        {isLoading && (
            <div style={{textAlign: 'center' , minHeight: 200, display: 'flex' , alignItems: 'center' }}>
             <Spin size ='large' tip="Loading movies..."/>
            </div>
        )}
        {error && (
            <Alert 
             message = "Error loading movies"
             description = {error}
             type = "error"
             showIcon
             />
         )}

        {!isLoading && !error && (
        <>
            <h2 style = {{marginBottom : 16 , fontSize: 'clamp(1.25rem, 4vw,1.5rem)' }}>
                 Movies in Theatres
            </h2>
        
            <Row gutter={[24, 32]}>
                {data &&
                    data.map((movie) => (
                        <Col key={movie._id} xs={24} sm={12} md={8} lg={6}>
                            <Movie movie={movie} />
                        </Col>
                    ))}
            </Row>
        </>
        
    )
}
</div>
    )
}


export default AllMovies;
