import React from 'react'
import { Routes, Route } from "react-router-dom";
import LandingComponent from '../LandingComponent';
import LoginComponent from '../LoginComponent';
import SignupComponent from '../SignupComponent';
import InformationComponent from '../InformationComponent';
import AdmissionEnquiryComponent from '../AdmissionEnquiryComponent';
import PublicLayoutComponent from './PublicLayoutComponent';

type BodyComponentProps = {
  
}

const PublicRoutesComponent: React.FC<BodyComponentProps> = ({  }) => {
  return (
    <main style={{ flex: 1, padding: '1rem' }}>
      
          <Routes>
            <Route element={<PublicLayoutComponent></PublicLayoutComponent>}>
                <Route path='/' element={<LandingComponent></LandingComponent>}></Route>
                <Route path='login' element={<LoginComponent></LoginComponent>}></Route>
                <Route path='signup' element={<SignupComponent></SignupComponent>}></Route>
                <Route path='enquiry' element={<AdmissionEnquiryComponent></AdmissionEnquiryComponent>}></Route>
                <Route path='facilities' element={<InformationComponent></InformationComponent>}></Route>
            </Route>
          </Routes>
    </main>
  )
}

export default PublicRoutesComponent