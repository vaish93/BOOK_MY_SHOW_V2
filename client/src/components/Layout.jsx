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

            <Header
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    background: '#F84464',
                }}
            >

                <Link
                    to="/"
                    style={{
                        color: '#fff',
                        fontWeight: 700,
                        fontSize: 22,
                    }}
                >
                    BookMyShow
                </Link>

                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                    }}
                >

                    {isAuthenticated ? (
                        <>
                            {['Admin', 'Partner'].includes(user?.role) && (
                                <>
                                    <Link to="/theatres" style={{ color: '#fff', whiteSpace: 'nowrap' }}>All Theatres</Link>
                                    <Link to="/theatres/create">
                                        <Button type="default" size="small" style={{ background: '#fff', color: '#F84464' }}>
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
                                style={{
                                    background: '#fff',
                                    color: '#F84464',
                                }}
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
                                    size="small"
                                    style={{ background: '#fff' }}
                                >
                                    Sign In
                                </Button>
                            </Link>

                            <Link to="/signup">
                                <Button
                                    type="default"
                                    size="small"
                                    style={{ background: '#fff' }}
                                >
                                    Sign Up
                                </Button>
                            </Link>
                        </>
                    )}

                </div>

            </Header>

            <Content>
                {props.children}
            </Content>

        </AntLayout>
    );
};


export default AppLayout;
