import { DocsLayout as DocsLayoutComponent } from '@/components/layout/DocsLayout';
import { DocsSidebar } from '@/components/layout/DocsSidebar';

export default function StrategicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DocsLayoutComponent sidebar={<DocsSidebar />}>
      {children}
    </DocsLayoutComponent>
  );
}
