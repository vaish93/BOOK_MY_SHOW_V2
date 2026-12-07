import React ,{createContext, useEffect,useState} from 'react'
import useHttp from '../hooks/useHttp';
import {fetchProfile,loginUser} from '../lib/apis';
import { useNavigate } from 'react-router';

const userContext = createContext({
    user: null,
    isAuthenticated: false,
    login: ()=>{
        
    },
    logout: ()=>{

    }

})

export const UserContextProvider = (props) => {

    const [user , setUser] = useState(null);
    const navigate = useNavigate();

    const {data , error, isLoading, sendRequest} =  useHttp(loginUser,false);
    const{
        data:profile, 
        error: profileError, 
        isLoading: isProfileLoading, 
        sendRequest: sendFetchProfile } = useHttp(fetchProfile, false);
   

    console.log(data);

    // case 1: when profile is loaded after login
    useEffect(() => {
        if(!isLoading && data){
            localStorage.setItem("token" , data.token)
            console.log("token",data.token)
            sendFetchProfile();
            navigate("/");

        }
    },[data]);

    useEffect(() => {
        if(!isProfileLoading && profile){
            setUser(profile);
            console.log(profile)
        }

    }, [profile, isProfileLoading]);

    // Case 2: when profile needs to be fetched just after first render 
    // if valid token is present 

    useEffect(() => {
        if (localStorage.getItem('token')) {
            sendFetchProfile();
        }
    }, []);

    const login = (userCreds) => {
        console.log(userCreds);
        sendRequest(userCreds);
    }

    const logout = () =>{
        localStorage.removeItem('token');
        setUser(null);

    }

    const context = {
        user: user,
        isAuthenticated: user ? true: false,
        login: login,
        logout: logout

    }

    return (
        <userContext.Provider value={context}>
            {props.children}
         </userContext.Provider>
    )
}

export default userContext;


// use the userContext.js to display options in Header.
// is user is loggedin then display a profile icon having a dropdown showcasing email
// and role 

// And another button for logout 
// if user is not authenticated then show signin and signup options
