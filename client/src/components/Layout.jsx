import {useContext} from 'react';
import { Layout as AntLayout, Button, Dropdown } from 'antd';
import { Link } from 'react-router';
import userContext from '../context/user-context'
import {UserOutlined} from '@ant-design/icons'
import './Layout.css';

const { Header, Content } = AntLayout;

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
                    <Link to="/" className="bms-logo" aria-label="BookMyShow home">
                        <span className="bms-logo-mark" aria-hidden="true">B</span>
                        <span className="bms-logo-word">BookMy<span>Show</span></span>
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

        </AntLayout>
    );
};


export default AppLayout;
