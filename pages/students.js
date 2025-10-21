import React, { useState, useEffect } from 'react';
import { Tabs, Table, List, Spin } from 'antd';

const { TabPane } = Tabs;

export default function StudentsPage({ students }) {
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoadingPosts(true);
      const res = await fetch('/api/posts');
      const data = await res.json();
      setPosts(data);
      setLoadingPosts(false);
    };
    fetchPosts();
  }, []);

  const studentColumns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Username', dataIndex: 'username', key: 'username' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'City', dataIndex: ['address', 'city'], key: 'city' },
  ];

  return (
    <Tabs defaultActiveKey="1" style={{ padding: '24px' }}>
      <TabPane tab="Student List" key="1">
        <Table
          dataSource={students}
          columns={studentColumns}
          rowKey="id"
          pagination={{ pageSize: 5 }}
        />
      </TabPane>
      <TabPane tab="Recent Posts" key="2">
        <Spin spinning={loadingPosts}>
          <List
            itemLayout="vertical"
            dataSource={posts}
            renderItem={(item) => (
              <List.Item key={item.id}>
                <List.Item.Meta title={item.title} />
                <div>{item.body}</div>
              </List.Item>
            )}
          />
        </Spin>
      </TabPane>
    </Tabs>
  );
}

// Static data fetching for students
export async function getStaticProps() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const students = await res.json();
  return {
    props: { students },
    revalidate: 60, // Optional: ISR
  };
}
