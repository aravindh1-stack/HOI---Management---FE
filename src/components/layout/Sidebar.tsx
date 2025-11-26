import React from 'react';
import { Layout, Menu, Button } from 'antd';
import { 
  DashboardOutlined, 
  AlertOutlined, 
  CheckCircleOutlined, 
  MenuFoldOutlined, 
  MenuUnfoldOutlined,
  UserOutlined,
  TeamOutlined,
  SettingOutlined,
  FileTextOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Sider } = Layout;

interface SidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onCollapse }) => {
  const navigate = useNavigate();

  const toggleCollapsed = () => {
    onCollapse(!collapsed);
  };

  return (
    <Sider 
      trigger={null} 
      collapsible 
      collapsed={collapsed}
      width={260}
      className="bg-[#1E293B] text-white h-screen fixed left-0 top-0 overflow-hidden z-10"
      style={{
        boxShadow: '4px 0 10px -3px rgba(0, 0, 0, 0.05)'
      }}
    >
      <div className="flex items-center justify-between p-4 h-16 border-b border-gray-700">
        {!collapsed && (
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-500 rounded-md mr-3 flex items-center justify-center">
              <span className="text-white font-bold">H</span>
            </div>
            <h2 className="text-lg font-semibold text-white">HOI</h2>
          </div>
        )}
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined className="text-gray-300" /> : <MenuFoldOutlined className="text-gray-300" />}
          onClick={toggleCollapsed}
          className="text-gray-300 hover:bg-gray-700 w-10 h-10 flex items-center justify-center"
        />
      </div>

      <div className="overflow-y-auto h-[calc(100vh-64px)] custom-scrollbar">
        <Menu
          mode="inline"
          defaultSelectedKeys={['1']}
          className="bg-transparent border-r-0 text-gray-300"
          theme="dark"
        >
          <Menu.Item 
            key="1" 
            icon={<DashboardOutlined className="text-lg" />} 
            onClick={() => navigate('/dashboard')}
            className="!py-3 !h-12 !mx-3 !my-1 !rounded-md hover:!bg-gray-700 !text-gray-200"
          >
            <span className="text-[15px] font-medium">Dashboard</span>
          </Menu.Item>
          
          <div className="px-5 py-2">
            <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
              {!collapsed ? "ACTIVITY" : <div className="h-4"></div>}
            </div>
            
            <Menu.Item 
              key="2" 
              icon={<CheckCircleOutlined className="text-base" />}
              onClick={() => navigate('/today-activity')}
              className="!py-2.5 !h-11 !mx-0 !my-1 !rounded-md hover:!bg-gray-700 !text-gray-200"
            >
              <span className="text-[14.5px]">Today's Activity</span>
            </Menu.Item>
            
            <Menu.Item 
              key="3" 
              icon={<AlertOutlined className="text-base" />}
              onClick={() => navigate('/alarming-activity')}
              className="!py-2.5 !h-11 !mx-0 !my-1 !rounded-md hover:!bg-gray-700 !text-gray-200"
            >
              <span className="text-[14.5px]">Alarming Activity</span>
            </Menu.Item>
            
            <Menu.Item 
              key="4" 
              icon={<FileTextOutlined className="text-base" />}
              onClick={() => navigate('/pending-approvals')}
              className="!py-2.5 !h-11 !mx-0 !my-1 !rounded-md hover:!bg-gray-700 !text-gray-200"
            >
              <span className="text-[14.5px]">Pending Approvals</span>
            </Menu.Item>
          </div>

          <div className="px-5 py-2 mt-2">
            <div className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
              {!collapsed ? "MANAGEMENT" : <div className="h-4"></div>}
            </div>
            
            <Menu.Item 
              key="5" 
              icon={<UserOutlined className="text-base" />}
              className="!py-2.5 !h-11 !mx-0 !my-1 !rounded-md hover:!bg-gray-700 !text-gray-200"
            >
              <span className="text-[14.5px]">Users</span>
            </Menu.Item>
            
            <Menu.Item 
              key="6" 
              icon={<TeamOutlined className="text-base" />}
              className="!py-2.5 !h-11 !mx-0 !my-1 !rounded-md hover:!bg-gray-700 !text-gray-200"
            >
              <span className="text-[14.5px]">Teams</span>
            </Menu.Item>
            
            <Menu.Item 
              key="7" 
              icon={<SettingOutlined className="text-base" />}
              className="!py-2.5 !h-11 !mx-0 !my-1 !rounded-md hover:!bg-gray-700 !text-gray-200"
            >
              <span className="text-[14.5px]">Settings</span>
            </Menu.Item>
          </div>
        </Menu>
      </div>
    </Sider>
  );
};

export default Sidebar;
