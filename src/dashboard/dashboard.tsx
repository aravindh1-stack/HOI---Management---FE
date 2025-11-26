import React from 'react';
import { Card, Typography, Button, Table, Tag, Space, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { 
  DashboardOutlined, 
  ClockCircleOutlined, 
  AlertOutlined, 
  CheckCircleOutlined,
  ReloadOutlined,
  FilterOutlined,
  EyeOutlined,
  CheckOutlined,
  CloseOutlined,
  EnvironmentOutlined,
  ThunderboltOutlined,
  MedicineBoxOutlined,
  ToolOutlined,
  WarningOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

// Table Data Types and Mock Data
interface ActivityItem {
  id: string;
  title: string;
  location: string;
  time: string;
  status: 'pending' | 'completed' | 'in-progress';
  type: 'supply' | 'medical' | 'infra' | 'other';
  priority: 'high' | 'medium' | 'low';
}

interface AlertItem {
  id: string;
  title: string;
  description: string;
  type: 'weather' | 'medical' | 'security' | 'other';
  priority: 'critical' | 'high' | 'medium';
  time: string;
}

interface ApprovalItem {
  id: string;
  title: string;
  requester: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  type: 'supply' | 'personnel' | 'funds' | 'other' | 'medical';
}

interface DashboardProps {
  onLogout?: () => void;
}

// Mock Data
const todayActivities: ActivityItem[] = [
  {
    id: '1',
    title: 'Supply Drop Request',
    location: 'Roghiniya Camp',
    time: '2 hours ago',
    status: 'pending',
    type: 'supply',
    priority: 'high'
  },
  {
    id: '2',
    title: 'Medical Team Deployment',
    location: 'Haiti',
    time: '1 hour ago',
    status: 'in-progress',
    type: 'medical',
    priority: 'high'
  },
  {
    id: '3',
    title: 'Infrastructure Assessment',
    location: 'Beirut',
    time: '30 minutes ago',
    status: 'pending',
    type: 'infra',
    priority: 'medium'
  }
];

const alarmingActivities: AlertItem[] = [
  {
    id: 'alert-1',
    title: 'Typhon Warning - Pacific Fleet',
    description: 'High impact weather alert affecting routes',
    type: 'weather',
    priority: 'critical',
    time: '15 minutes ago'
  },
  {
    id: 'alert-2',
    title: 'Critical Resource Shortage',
    description: 'Medical supplies below threshold in Region 4',
    type: 'medical',
    priority: 'high',
    time: '1 hour ago'
  },
  {
    id: 'alert-3',
    title: 'Security Alert - Restricted Zone Breach',
    description: 'Unauthorized access detected in Sector 7',
    type: 'security',
    priority: 'critical',
    time: '45 minutes ago'
  }
];

const pendingApprovals: ApprovalItem[] = [
  {
    id: 'app-1',
    title: 'Emergency Medical Supplies',
    requester: 'Dr. Sarah Johnson',
    date: '2023-06-15',
    status: 'pending',
    type: 'supply'  // Changed from 'medical' to 'supply' to match the type
  },
  {
    id: 'app-2',
    title: 'Field Kit Deployment',
    requester: 'Logistics Team',
    date: '2023-06-14',
    status: 'pending',
    type: 'supply'
  },
  {
    id: 'app-3',
    title: 'Disaster Relief Funds',
    requester: 'Finance Department',
    date: '2023-06-13',
    status: 'pending',
    type: 'funds'
  }
];

const Dashboard: React.FC<DashboardProps> = () => {
  // Stats data
  const stats = {
    todayActivities: todayActivities.length,
    alarmingActivities: alarmingActivities.length,
    pendingApprovals: pendingApprovals.length,
  };

  const handleRefresh = (section: string) => {
    console.log(`Refreshing ${section}...`);
    // Add your refresh logic here
  };

  // Table Columns
  const activityColumns: ColumnsType<ActivityItem> = [
    {
      title: 'Activity',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: ActivityItem) => (
        <div className="flex items-center">
          {record.type === 'medical' ? (
            <MedicineBoxOutlined className="text-red-500 mr-2" />
          ) : record.type === 'supply' ? (
            <ToolOutlined className="text-blue-500 mr-2" />
          ) : (
            <EnvironmentOutlined className="text-green-500 mr-2" />
          )}
          <div>
            <div className="font-medium">{text}</div>
            <div className="text-xs text-gray-500 flex items-center">
              <EnvironmentOutlined className="mr-1" />
              {record.location}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag 
          color={
            status === 'completed' ? 'green' : 
            status === 'in-progress' ? 'blue' : 'orange'
          }
          className="capitalize"
        >
          {status.replace('-', ' ')}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <Space size="small">
          <Tooltip title="View Details">
            <Button type="text" icon={<EyeOutlined />} size="small" />
          </Tooltip>
          <Tooltip title="Mark as Complete">
            <Button type="text" icon={<CheckOutlined />} size="small" className="text-green-500" />
          </Tooltip>
        </Space>
      ),
    },
  ];

  const alertColumns: ColumnsType<AlertItem> = [
    {
      title: 'Alert',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: AlertItem) => (
        <div>
          <div className="font-medium flex items-center">
            {record.priority === 'critical' ? (
              <ThunderboltOutlined className="text-red-500 mr-2" />
            ) : (
              <WarningOutlined className="text-orange-500 mr-2" />
            )}
            {text}
          </div>
          <div className="text-xs text-gray-500">{record.description}</div>
          <div className="text-xs text-gray-400 mt-1">{record.time}</div>
        </div>
      ),
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: string) => (
        <Tag 
          color={
            priority === 'critical' ? 'red' : 
            priority === 'high' ? 'orange' : 'blue'
          }
          className="capitalize"
        >
          {priority}
        </Tag>
      ),
    },
  ];

  const approvalColumns: ColumnsType<ApprovalItem> = [
    {
      title: 'Request',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: ApprovalItem) => (
        <div>
          <div className="font-medium">{text}</div>
          <div className="text-xs text-gray-500">
            Requested by {record.requester} • {record.date}
          </div>
        </div>
      ),
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <Tag color={
          type === 'medical' ? 'red' : 
          type === 'supply' ? 'blue' : 
          type === 'funds' ? 'green' : 'default'
        } className="capitalize">
          {type}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: () => (
        <Space size="small">
          <Button type="primary" size="small" icon={<CheckOutlined />} />
          <Button danger size="small" icon={<CloseOutlined />} />
        </Space>
      ),
    },
  ];

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-gray-50 min-h-screen transition-all duration-300">
      {/* Header Section */}
      <div className="mb-6 md:mb-8">
        <div className="flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center">
              <div className="p-2 bg-blue-50 rounded-lg mr-3">
                <DashboardOutlined className="text-xl text-blue-500" />
              </div>
              <div>
                <Title level={3} className="!m-0 !text-xl sm:!text-2xl font-semibold text-gray-800">
                  Dashboard
                </Title>
                <Text type="secondary" className="!text-gray-500 text-sm sm:text-[15px] leading-snug">
                  Get a quick overview of key metrics and manage your institution
                </Text>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              icon={<FilterOutlined className="text-base" />} 
              className="flex items-center justify-center h-9 w-9 sm:w-auto sm:px-4 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 hover:text-gray-900 transition-colors"
            >
              <span className="hidden sm:inline text-sm font-medium ml-1.5">Filters</span>
            </Button>
            <Button 
              type="primary" 
              icon={<ReloadOutlined className="text-base" />} 
              onClick={() => handleRefresh('all')}
              className="flex items-center justify-center h-9 w-9 sm:w-auto sm:px-4 rounded-lg transition-all"
            >
              <span className="hidden sm:inline text-sm font-medium ml-1.5">Refresh</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-6 md:mb-8">
        {[
          {
            title: "Today's Activity",
            value: stats.todayActivities,
            change: { value: '+12%', isPositive: true, label: 'from yesterday' },
            icon: <ClockCircleOutlined className="text-blue-500 text-xl" />,
            bgColor: 'bg-blue-50',
            changeColor: 'text-green-500'
          },
          {
            title: 'Alarming Activity',
            value: stats.alarmingActivities,
            change: { value: '+3', isPositive: false, label: 'new today' },
            icon: <AlertOutlined className="text-red-500 text-xl" />,
            bgColor: 'bg-red-50',
            changeColor: 'text-red-500'
          },
          {
            title: 'Pending Approvals',
            value: stats.pendingApprovals,
            change: { value: `${stats.pendingApprovals}`, isPositive: null, label: 'waiting for review' },
            icon: <CheckCircleOutlined className="text-yellow-500 text-xl" />,
            bgColor: 'bg-yellow-50',
            changeColor: 'text-yellow-500'
          }
        ].map((card, index) => (
          <Card 
            key={index}
            className="h-full border-0 shadow-sm hover:shadow-md transition-all duration-300 bg-white rounded-xl overflow-hidden"
            bodyStyle={{ padding: '1.25rem 1.5rem' }}
          >
            <div className="flex items-start justify-between h-full">
              <div className="space-y-2.5">
                <Text type="secondary" className="!text-sm font-medium text-gray-500 block">
                  {card.title}
                </Text>
                <div className="text-2xl font-bold text-gray-800">
                  {card.value}
                </div>
                <div className={`text-xs font-medium ${card.changeColor} flex items-center`}>
                  {card.change.isPositive !== null && (
                    <span className={`inline-block w-2 h-2 rounded-full ${card.change.isPositive ? 'bg-green-500' : 'bg-red-500'} mr-1.5`}></span>
                  )}
                  {card.change.value} {card.change.label}
                </div>
              </div>
              <div className={`p-2.5 rounded-lg ${card.bgColor} flex-shrink-0 ml-4`}>
                {card.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Data Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {/* Today's Activity */}
        <Card 
          className="h-full border-0 shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-md"
          bodyStyle={{ padding: 0, flex: 1, display: 'flex', flexDirection: 'column' }}
          title={
            <div className="px-4 sm:px-5 pt-4 pb-2 flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-1.5 bg-blue-50 rounded-lg mr-3">
                  <ClockCircleOutlined className="text-blue-500 text-lg" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-gray-800 m-0">Today's Activity</h4>
                  <span className="text-xs text-gray-500">Recent updates and actions</span>
                </div>
                <span className="ml-3 bg-blue-50 text-blue-600 text-xs font-semibold px-2 py-1 rounded-full">
                  {stats.todayActivities}
                </span>
              </div>
              <Button 
                type="text" 
                size="small" 
                icon={<ReloadOutlined className="text-gray-400 hover:text-blue-500 transition-colors" />} 
                onClick={() => handleRefresh('today')}
                className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100"
              />
            </div>
          }
        >
          <div className="p-3 sm:p-4 flex-1 overflow-hidden">
            <Table
              dataSource={todayActivities}
              columns={activityColumns}
              pagination={false}
              size="middle"
              rowKey="id"
              className="dashboard-table"
              rowClassName="hover:bg-gray-50 transition-colors"
              scroll={{ y: 300 }}
            />
          </div>
        </Card>

        {/* Alarming Activity */}
        <Card 
          className="h-full border-0 shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-md"
          bodyStyle={{ padding: 0, flex: 1, display: 'flex', flexDirection: 'column' }}
          title={
            <div className="px-4 sm:px-5 pt-4 pb-2 flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-1.5 bg-red-50 rounded-lg mr-3">
                  <AlertOutlined className="text-red-500 text-lg" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-gray-800 m-0">Alarming Activity</h4>
                  <span className="text-xs text-gray-500">Requires immediate attention</span>
                </div>
                <span className="ml-3 bg-red-50 text-red-600 text-xs font-semibold px-2 py-1 rounded-full">
                  {stats.alarmingActivities}
                </span>
              </div>
              <Button 
                type="text" 
                size="small" 
                icon={<ReloadOutlined className="text-gray-400 hover:text-red-500 transition-colors" />} 
                onClick={() => handleRefresh('alarming')}
                className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100"
              />
            </div>
          }
        >
          <div className="p-3 sm:p-4 flex-1 overflow-hidden">
            <Table
              dataSource={alarmingActivities}
              columns={alertColumns}
              pagination={false}
              size="middle"
              rowKey="id"
              className="dashboard-table"
              rowClassName="hover:bg-gray-50 transition-colors"
              scroll={{ y: 300 }}
            />
          </div>
        </Card>

        {/* Pending Approvals */}
        <Card 
          className="h-full border-0 shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-md"
          bodyStyle={{ padding: 0, flex: 1, display: 'flex', flexDirection: 'column' }}
          title={
            <div className="px-4 sm:px-5 pt-4 pb-2 flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-1.5 bg-yellow-50 rounded-lg mr-3">
                  <CheckCircleOutlined className="text-yellow-500 text-lg" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-gray-800 m-0">Pending Approvals</h4>
                  <span className="text-xs text-gray-500">Waiting for your review</span>
                </div>
                <span className="ml-3 bg-yellow-50 text-yellow-600 text-xs font-semibold px-2 py-1 rounded-full">
                  {stats.pendingApprovals}
                </span>
              </div>
              <Button 
                type="text" 
                size="small" 
                icon={<ReloadOutlined className="text-gray-400 hover:text-yellow-500 transition-colors" />} 
                onClick={() => handleRefresh('approvals')}
                className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-gray-100"
              />
            </div>
          }
        >
          <div className="p-3 sm:p-4 flex-1 overflow-hidden">
            <Table
              dataSource={pendingApprovals}
              columns={approvalColumns}
              pagination={false}
              size="middle"
              rowKey="id"
              className="dashboard-table"
              rowClassName="hover:bg-gray-50 transition-colors"
              scroll={{ y: 300 }}
            />
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
