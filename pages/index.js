import { Button, Typography } from 'antd';
import Link from 'next/link';

const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <div style={{ padding: '40px' }}>
      <Title>Welcome to the Student Dashboard</Title>
      <Paragraph>
        This app demonstrates static and server-side data fetching using Next.js and Ant Design.
      </Paragraph>
      <Link href="/students">
        <Button type="primary">Go to Students Page</Button>
      </Link>
    </div>
  );
}
