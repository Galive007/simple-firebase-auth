import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../Firebase/firebase.init';

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider()

const Login = () => {
    const [user, setUser] = useState(null)
    const handleGoogleSignIn = () => {
        // console.log('button clicked');
        signInWithPopup(auth, googleProvider).then(result => {
            // console.log(result.user);
            setUser(result.user)
        })
            .catch(error => {
                console.log(error);

            })

    }
    const handleGoogleSignOut = () => {
        signOut(auth)
            .then(() => {
                console.log('Sign out Done')
                setUser(null)
            }).catch((error) => {
                console.log(error)

            })
    }
    const handleGithubSignIn = () => {
        githubProvider.addScope('user:email');
        signInWithPopup(auth, githubProvider)
            .then(result => {
                console.log(result.user);
                setUser(result.user)

            }).catch(error => {
                console.log(error);

            })

    }
    return (
        <div>
            <h2>This is Login Page</h2>
            {/* <button onClick={handleGoogleSignIn} className='btn'>Google SignIn</button>
            <button onClick={handleGoogleSignOut} className='btn'>Sign Out</button> */}
            {
                user ?
                    <button onClick={handleGoogleSignOut} className='btn'>Sign Out</button>
                    :
                    <>
                        <button onClick={handleGoogleSignIn} className='btn'>Google SignIn</button>
                        <button onClick={handleGithubSignIn} className='btn'>Github SignIn</button>
                    </>
            }
            {user && <div>
                <h2>{user?.displayName}</h2>
                <h2>{user.email}</h2>
                <img src={user.photoURL} alt="" />
            </div>}
        </div>

    );
};

export default Login;