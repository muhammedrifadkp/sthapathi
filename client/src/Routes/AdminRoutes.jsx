import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Products from '../pages/admin/Product';
import Dashboard from '../pages/admin/Dashboard';
import AdminLayout from '../layout/AdminLayout/Adminlayout';
import AllProducts from '../pages/admin/Allproducts';
import AddService from '../pages/admin/Addservice';

import AdminLogin from '../pages/auth/AdminLogin';
import AdminSignup from '../pages/auth/AdminSignup';
import ForgotPassword from '../pages/auth/Forgot-password';
import ResetPassword from '../pages/auth/ResetPassword';

import PrivateRoute from './PrivateRoute';
import EditProduct from '../pages/admin/Editproduct';
import AddReview from '../pages/admin/Addreview';
import AdminReviews from '../pages/admin/Allreviews';
import EditReview from '../pages/admin/Editreview';
import AdminCareerAdd from '../pages/admin/Addjob';
import UserCareerList from '../pages/admin/Joblist';

function AdminRoutes() {
    return (
        <Routes>
            {/* ✅ Public Routes */}
            <Route path="login" element={<AdminLogin />} />
            <Route path="signup" element={<AdminSignup />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
            <Route path="forgot-password/:token" element={<ResetPassword />} />

            {/* ✅ Protected Admin Routes with Layout */}
            <Route path="/" element={<AdminLayout />}>
                <Route index element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                <Route path="project" element={<PrivateRoute><Products /></PrivateRoute>} />
                <Route path="project/:id" element={<PrivateRoute><Products /></PrivateRoute>} />
                <Route path="editproduct/:id" element={<PrivateRoute><EditProduct /></PrivateRoute>} />
                <Route path="allproject" element={<PrivateRoute><AllProducts /></PrivateRoute>} />
                <Route path="addservice" element={<PrivateRoute><AddService /></PrivateRoute>} />
                <Route path="add-review" element={<PrivateRoute><AddReview /></PrivateRoute>} />
                <Route path="get-reviews" element={<PrivateRoute><AdminReviews /></PrivateRoute>} />
                <Route path="add-career" element={<PrivateRoute><AdminCareerAdd /></PrivateRoute>} />
                <Route path="allcareer" element={<PrivateRoute><UserCareerList /></PrivateRoute>} />
                <Route path="edit-review/:id" element={<PrivateRoute><EditReview /></PrivateRoute>} />

            </Route>
        </Routes>
    );
}

export default AdminRoutes;
