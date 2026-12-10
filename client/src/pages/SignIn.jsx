import React,{useContext} from 'react'
import {Form , Input , Button , Card} from 'antd'
import {Link} from 'react-router'
import UserContext from '../context/user-context'

const SignIn = ()=>{
    const [form] = Form.useForm();
    const {login} = useContext(UserContext);

    const onFinish = (values)=>{
        console.log('Sign in',values)
        login(values)

    }

    return (
        <div style = {{ maxWidth: 400, margin: '40px auto', padding: '0 16px' }}>
            <Card title = "Sign In">
                <Form
                    form = {form}
                    Layout = "vertical"
                    onFinish={onFinish}
                >
                    <Form.Item
                        name = "email"
                        label = "Email"
                        rules = {[
                            {required: true, message: 'Please enter your email'},
                            {type: 'email', message: 'Please enter a valid email'}
                        ]}
                        >
                            <Input placeholder="Enter your email" />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        label="Password"
                        rules={[{required: true, message: 'Please enter your password'}]}
                    >
                        <Input.Password placeholder="Enter your password" />
                    </Form.Item>    

                    <div style={{ textAlign: 'right', marginBottom: 16 }}>
                        <Link to="/forgot-password">Forgot password?</Link>
                    </div>

                    <Form.Item>
                        <Button type= "primary" htmlType="submit" block>
                            Sign In
                        </Button>
                    </Form.Item>

                    <div style={{textAlign: 'center'}}>
                    Don't have an account <Link to="/signup">Sign Up</Link>
                    </div>


                </Form>
                </Card>
                </div>
                
            
    )




}

export default SignIn;
