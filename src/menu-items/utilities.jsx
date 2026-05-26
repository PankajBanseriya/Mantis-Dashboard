// assets
import {
  AppstoreAddOutlined,
  AntDesignOutlined,
  PlusCircleOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  LoadingOutlined
} from '@ant-design/icons';


// icons
const icons = {
  ShoppingCartOutlined,
  UserOutlined,
  PlusCircleOutlined,
  AntDesignOutlined,
  LoadingOutlined,
  AppstoreAddOutlined
};

// ==============================|| MENU ITEMS - UTILITIES ||============================== //

const utilities = {
  id: 'utilities',
  title: 'Utilities',
  type: 'group',
  children: [
    {
      id: 'util-products',
      title: 'Products',
      type: 'item',
      url: '/products',
      icon: icons.ShoppingCartOutlined
    },
    {
      id: 'util-users',
      title: 'Users',
      type: 'item',
      url: '/users',
      icon: icons.UserOutlined
    },
    {
      id: 'add-product',
      title: 'Add Product',
      type: 'item',
      url: '/product/add',
      icon: icons.PlusCircleOutlined
    }
  ]
};

export default utilities;
