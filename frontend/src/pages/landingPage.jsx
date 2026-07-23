import React from "react";
import {Route , BrowserRouter as Router , Routes ,Link} from 'react-router-dom'; 

import '../App.css'

export default function LandingPage(){
    return(
    <div className="landingPageContainer">
        <nav>
            <div className="navHeader">
            <h2>Video Call App</h2>
            </div>
            <div className="navlist">
                <p>Join as guest </p>
                <p>Register</p>
                <div role="button">
                    <p>Login</p>
                </div>
            </div>
        </nav>

        <div className="landingMainContainer">
            <div>
                <h2><span style={{color : '#FF8939'}}>Connect</span> with your loved ones</h2>
                <p>Cover a distance with ishant dahiya</p>
                <div role="button">
                    <Link to={'/home'}>Get Started </Link>
                </div>
            </div>
            <div>
                <img src="/mobile.png" alt="mobile" />
            </div>
        </div>
        
    </div>
    )
}