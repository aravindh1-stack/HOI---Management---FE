import React from 'react';
import { Layout, Typography } from 'antd';

const { Footer: AntFooter } = Layout;
const { Text } = Typography;

const Footer: React.FC = () => {
  return (
    <AntFooter className="bg-white border-t border-gray-200 text-center py-4">
      <div className="container mx-auto px-4">
        <Text type="secondary">
          © {new Date().getFullYear()} HOI Management System. All rights reserved.
        </Text>
        <div className="mt-2">
          <Text type="secondary" className="text-sm">
            Version 1.0.0
          </Text>
        </div>
      </div>
    </AntFooter>
  );
};

export default Footer;
