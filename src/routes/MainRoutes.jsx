import { lazy } from 'react';

// project imports
import Loadable from '../components/Loadable';
import DashboardLayout from '../layout/Dashboard';
import ProductDetail from '../pages/component-overview/productDetail';
import AddProduct from '../pages/component-overview/addProduct';

// render- Dashboard
const DashboardDefault = Loadable(lazy(() => import('../pages/dashboard/default')));

// render - color
const Users = Loadable(lazy(() => import('../pages/component-overview/users')));
const Products = Loadable(lazy(() => import('../pages/component-overview/products')));


// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <DashboardLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
      children: [
        {
          path: '',
          element: <DashboardDefault />
        }
      ]
    },
    {
      path: 'products',
      element: <Products />
    },
    {
      path: 'product/:id',
      element: <ProductDetail/>
    },
    {
      path: 'users',
      element: <Users />
    },
    {
      path: 'product/add',
      element: <AddProduct/>
    },
  ]
};

export default MainRoutes;
