import {useContext} from 'react';
import { Layout as AntLayout, Button, Dropdown } from 'antd';
import { Link } from 'react-router';
import userContext from '../context/user-context'
import { UserOutlined, SafetyCertificateOutlined, MailOutlined, RightOutlined } from '@ant-design/icons'
import './Layout.css';
import Chatbot from "./Chatbot";

const { Header, Content, Footer } = AntLayout;

const AppLayout = (props) => {
    const { user, isAuthenticated, logout } = useContext(userContext);

    const profileItems = [
        {
            key: 'email',
            label: `Email: ${user?.email || 'N/A'}`,
        },
        {
            key: 'role',
            label: user?.role
                ? `Role: ${user.role}`
                : 'Role: N/A',
        },
    ];

    return (
        <AntLayout>

            <Header className="bms-header">
                <div className="bms-header-inner">
                    <Link to="/" className="bms-logo" aria-label="MovieHub home">
                        <span className="bms-logo-mark" aria-hidden="true">M</span>
                        <span className="bms-logo-word">Movie<span>Hub</span></span>
                    </Link>

                    <div className="bms-header-tagline">Every seat has a story.</div>

                    <nav className="bms-header-nav" aria-label="Main navigation">
                        <Link to="/" className="bms-nav-link">Movies</Link>
                        {['Admin', 'Partner'].includes(user?.role) && (
                            <Link to="/theatres" className="bms-nav-link">Theatres</Link>
                        )}
                    </nav>

                    <div className="bms-header-actions">

                    {isAuthenticated ? (
                        <>
                            {['Admin', 'Partner'].includes(user?.role) && (
                                <>
                                    <Link to="/theatres/create">
                                        <Button className="bms-create-button" type="default" size="middle">
                                            Create Theatre
                                        </Button>
                                    </Link>
                                </>
                            )}
                            <Dropdown
                                menu={{ items: profileItems, selectable: false }}
                                trigger={['click']}
                                placement="bottomRight"
                                arrow
                            >
                                <Button
                                    aria-label="Open profile details"
                                    title="Profile"
                                    type="default"
                                    shape="circle"
                                    className="bms-profile-button"
                                    icon={<UserOutlined />}
                                />
                            </Dropdown>

                            <Button
                                type="default"
                                size="small"
                                shape="round"
                                className="bms-logout-button"
                                onClick={logout}
                            >
                                Logout
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link to="/signin">
                                <Button
                                    type="default"
                                    size="middle"
                                    className="bms-auth-button"
                                >
                                    Sign In
                                </Button>
                            </Link>

                            <Link to="/signup">
                                <Button
                                    type="default"
                                    size="middle"
                                    className="bms-signup-button"
                                >
                                    Sign Up
                                </Button>
                            </Link>
                        </>
                    )}

                    </div>
                </div>
            </Header>

            <Content>
                {props.children}
            </Content>

            <Chatbot />

            <Footer className="bms-footer">
                <div className="bms-footer-inner">
                    <div className="bms-footer-brand-block">
                        <Link to="/" className="bms-footer-logo" aria-label="MovieHub home">
                            <span className="bms-footer-logo-mark" aria-hidden="true">M</span>
                            <span>Movie<span>Hub</span></span>
                        </Link>
                        <p>Your next great movie experience starts here. Discover the latest films and make every seat yours.</p>
                    </div>

                    <div className="bms-footer-feature">
                        <span className="bms-footer-icon" aria-hidden="true"><SafetyCertificateOutlined /></span>
                        <div>
                            <h2>Book with confidence</h2>
                            <p>Choose your movie, pick your seats, and enjoy a simple, secure booking experience.</p>
                            <Link to="/" className="bms-footer-link">Explore movies <RightOutlined /></Link>
                        </div>
                    </div>

                    <div className="bms-footer-feature">
                        <span className="bms-footer-icon" aria-hidden="true"><MailOutlined /></span>
                        <div>
                            <h2>Stay in the picture</h2>
                            <p>Check back for new releases, showtimes, and movie updates.</p>
                            <span className="bms-footer-news-status"><span aria-hidden="true">●</span> Your next story is waiting</span>
                        </div>
                    </div>
                </div>
                <div className="bms-footer-bottom">
                    <span>© {new Date().getFullYear()} <span>MovieHub</span>. All rights reserved.</span>
                    <span>Made for movie lovers.</span>
                </div>
            </Footer>

        </AntLayout>
    );
};


export default AppLayout;
