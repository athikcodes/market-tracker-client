import { createBrowserRouter } from "react-router";
import RouterLayout from "../Layout/RouterLayout";
import Home from "../Pages/Home/Home/Home";
import ProductDetails from "../Pages/Home/AllProducts/AllProducts";
import ViewDetails from "../Pages/Home/Home/ViewDetails/ViewDetails";
import AuthLayout from "../Layout/AuthLayout";
import Register from "../Pages/Authentication/Register/Register";
import Login from "../Pages/Authentication/Login/Login";
import DashBoardLayout from "../Layout/DashBoardLayout";
import ManageWatchlist from "../Pages/Dashboard/ManageWatchlist/ManageWatchlist";
import Payment from "../Pages/Dashboard/Payment/Payment";
import MyOrderlist from "../Pages/Dashboard/MyOrderlist/MyOrderlist";
import AllProducts from "../Pages/Home/AllProducts/AllProducts";
import ViewPriceTrends from "../Pages/Dashboard/ViewPriceTrends/ViewPriceTrends";
import AddProduct from "../Pages/Dashboard/Vendor/AddProduct/AddProduct";
import MyProducts from "../Pages/Dashboard/Vendor/MyProducts/MyProducts";
import UpdateProduct from "../Pages/Dashboard/Vendor/UpdateProduct/UpdateProduct";
import MakeAdmin from "../Pages/Dashboard/Admin/MakeAdmin.jsx/MakeAdmin";
import AllUsers from "../Pages/Dashboard/Admin/AllUsers/AllUsers";
import AdminAllProducts from "../Pages/Dashboard/Admin/AllProduct/AdminAllProducts";
import PrivateRoutes from "../routes/PrivateRoutes";
import AllOrders from "../Pages/Dashboard/Admin/AllOrders/AllOrders";
import AddAdvertisement from "../Pages/Dashboard/Vendor/AddAdvertisement/AddAdvertisement";
import MyAdvertisements from "../Pages/Dashboard/Vendor/MyAdvertisement/MyAdvertisements";
import AdminAllAdvertisements from "../Pages/Dashboard/Admin/AdminAllAdvertisements/AdminAllAdvertisements";
import Forbidden from "../Pages/Forbidden/Forbidden";
import AdminRoutes from "../routes/AdminRoutes";
import DashHome from "../Pages/Dashboard/DashHome/DashHome";
import ErrorPage from "../components/ErrorPage/ErrorPage";
import VendorRoutes from "../routes/VendorRoutes";
import AddOffer from "../Pages/Dashboard/Admin/AdminOffer/AddOffer";
import Offers from "../Pages/Home/Offers/Offers";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <RouterLayout></RouterLayout>,
    children:[

        {
            path:'/',
            element:<Home></Home>

        },
        {
          path: "/product/:id",
          element: <PrivateRoutes>
            <ViewDetails />
          </PrivateRoutes>
        },

        {
        path: "/all-products",
        element: <PrivateRoutes>
          <AllProducts />
        </PrivateRoutes>
        },
        
        {
          path:"/offers",
          element:<Offers></Offers>
        },

        {
          path:'/forbidden',
          element:<Forbidden></Forbidden>
        },
        {
          path:'*',
          element:<ErrorPage></ErrorPage>
        }
        
    ]
  },

  {
    path:'/',
    element:<AuthLayout></AuthLayout>,
    children:[
      {
        path:'register',
        element:<Register></Register>

      },
      {
        path:'login',
        element:<Login></Login>
      }
    ]

  },

  {
    path:'/dashboard',
    element:<PrivateRoutes>
      <DashBoardLayout></DashBoardLayout>,
    </PrivateRoutes>,
    children:[

      {
        index:true,
        element:<DashHome></DashHome>
      },
      {
        path:'watchList',
        element:<ManageWatchlist></ManageWatchlist>
      },
      {
          path:'myOrder',
          element:<MyOrderlist></MyOrderlist>
      },
      {
        path:'viewTrend',
        element:<ViewPriceTrends></ViewPriceTrends>
      },
      {
        path:'payment/:id',
        element:<Payment></Payment>
      },

      //vendor route

      {
        path:'addProduct',
        element:<VendorRoutes>
          <AddProduct></AddProduct>
        </VendorRoutes>

      },
      {
        path:'myProducts',
        element:<VendorRoutes>
          <MyProducts></MyProducts>
        </VendorRoutes>
      },
      {
        path:'updateProduct/:id',
        element:<VendorRoutes><UpdateProduct></UpdateProduct></VendorRoutes>
      },
      {
        path:'addAdvertisement',
        element:<VendorRoutes><AddAdvertisement></AddAdvertisement></VendorRoutes>
      },
      {
        path:'myAdvertisement',
        element:<VendorRoutes><MyAdvertisements></MyAdvertisements></VendorRoutes>
      },

      //make admin route

      {
        path:'makeAdmin',
        element:<AdminRoutes><MakeAdmin></MakeAdmin></AdminRoutes>
      },
      {
        path:'allUsers',
        element:<AdminRoutes><AllUsers></AllUsers></AdminRoutes>
      },
      {
        path:'AdminAllProduct',
        element:<AdminRoutes><AdminAllProducts></AdminAllProducts></AdminRoutes>

      },
      {
        path:'allOrders',
        element:<AdminRoutes><AllOrders></AllOrders></AdminRoutes>

      },
      {
        path:'allAdvertisement',
        element:<AdminRoutes>
          <AdminAllAdvertisements></AdminAllAdvertisements>
          </AdminRoutes>

      },

      {
        path:'addOffer',
        element:<AdminRoutes>
          <AddOffer></AddOffer>
        </AdminRoutes>
      }






    ]
  }
]);