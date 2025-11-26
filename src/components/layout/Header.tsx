import React, { useState } from 'react';
import { Input, Badge, Dropdown, Button } from 'antd';
import type { MenuProps } from 'antd';
import { 
  SearchOutlined, 
  BellOutlined, 
  UserOutlined, 
  DownOutlined, 
  LogoutOutlined, 
  MenuFoldOutlined, 
  MenuUnfoldOutlined,
  SettingOutlined
} from '@ant-design/icons';

interface HeaderProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const { Search } = Input;

const Header: React.FC<HeaderProps> = ({ collapsed, onToggleCollapse }) => {
  const [searchQuery, setSearchQuery] = useState('');

    const userMenu: MenuProps = {
    items: [
      {
        key: 'profile',
        icon: <UserOutlined className="text-gray-600" />,
        label: 'Your Profile',
        className: 'py-2 h-10 text-sm font-medium text-gray-700 hover:!bg-gray-50',
      },
      {
        key: 'settings',
        icon: <SettingOutlined className="text-gray-600" />,
        label: 'Settings',
        className: 'py-2 h-10 text-sm font-medium text-gray-700 hover:!bg-gray-50',
      },
      {
        type: 'divider',
        className: 'my-1',
        key: 'divider',
      },
      {
        key: 'logout',
        icon: <LogoutOutlined className="text-gray-600" />,
        label: 'Sign out',
        className: 'py-2 h-10 text-sm font-medium text-red-600 hover:!bg-red-50',
      }
    ],
    className: 'py-1.5',
    style: { 
      borderRadius: '8px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
    },
  };

  return (
    <header className="bg-white border-b border-gray-200 h-16 px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined className="text-gray-600" /> : <MenuFoldOutlined className="text-gray-600" />}
          onClick={onToggleCollapse}
          className="w-10 h-10 flex items-center justify-center mr-2 hover:bg-gray-100 rounded-full"
        />
        <div className="relative w-72">
          <Search
            placeholder="Search..."
            prefix={<SearchOutlined className="text-gray-400" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full"
            classNames={{
              input: 'h-9 rounded-lg bg-gray-50 border-gray-200 hover:border-blue-300 focus:border-blue-400',
              prefix: 'mr-2'
            }}
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-5">
        <div className="relative">
          <Badge 
            count={5} 
            className="cursor-pointer"
            style={{ 
              boxShadow: 'none',
              backgroundColor: '#EF4444',
              color: 'white',
              fontWeight: 600,
              fontSize: '11px',
              height: '18px',
              minWidth: '18px',
              lineHeight: '18px',
              padding: '0 5px',
              top: '2px',
              right: '2px'
            }}
          >
            <Button
              type="text"
              icon={<BellOutlined className="text-xl text-gray-600" />}
              className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full"
            />
          </Badge>
        </div>
        
        <div className="h-8 w-px bg-gray-200" />
        
        <Dropdown 
          menu={userMenu} 
          trigger={['click']}
          overlayClassName="w-48"
        >
          <div className="flex items-center cursor-pointer h-10 px-2 rounded-lg hover:bg-gray-50">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-medium">
              AU
            </div>
            <div className="ml-2.5 mr-1.5">
              <div className="text-sm font-medium text-gray-800 leading-none">Admin User</div>
              <div className="text-xs text-gray-500 mt-0.5">Administrator</div>
            </div>
            <DownOutlined className="text-xs text-gray-400" />
          </div>
        </Dropdown>
      </div>
    </header>
  );
};

export default Header;
