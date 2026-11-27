import { Cpu, Server, Zap, Layers, Headset, TrendingUp } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  index: string;
  title: string;
  Icon: LucideIcon;
  description: string;
  /** Theme colour: hover glow, diagram accent, wireframe tint. */
  glow: string;
  /** Solid lime badge with black text (card 01). */
  solid?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'DEVOPS & AUTOMATION',
    Icon: Cpu,
    glow: '#DFFF00',
    solid: true,
    description:
      'Streamline software delivery through CI/CD pipelines, Infrastructure as Code (Terraform), and automated deployment workflows that improve reliability and development speed. Experience zero-downtime deployments with immutable infrastructure patterns.',
  },
  {
    index: '02',
    title: 'APPLICATION DEPLOYMENT',
    Icon: Server,
    glow: '#22D3EE',
    description:
      'Deploy and manage websites, APIs, and cloud-native applications with SSL configuration, domain management, monitoring, and production-ready hosting environments. Full lifecycle management from staging to production environments.',
  },
  {
    index: '03',
    title: 'SERVERLESS SOLUTIONS',
    Icon: Zap,
    glow: '#FB923C',
    description:
      'Developing cost-effective serverless applications using AWS Lambda and Azure Functions for scalable cloud operations. Event-driven architectures that scale infinitely while maintaining sub-millisecond response times.',
  },
  {
    index: '04',
    title: 'CONTAINERIZATION',
    Icon: Layers,
    glow: '#60A5FA',
    description:
      'Containerize applications using Docker and deploy them with Kubernetes to ensure scalability, portability, high availability, and efficient resource utilization. Secure, isolated execution environments across any cloud provider.',
  },
  {
    index: '05',
    title: 'ERP/CRM SUPPORT',
    Icon: Headset,
    glow: '#A78BFA',
    description:
      'End-to-end support for ERP/CRM users: troubleshooting functional issues, documenting and analysing bugs, coordinating fixes with developers, and testing fixes, features and integrations before they reach the customer.',
  },
  {
    index: '06',
    title: 'BUSINESS ANALYSIS',
    Icon: TrendingUp,
    glow: '#34D399',
    description:
      'Understanding customer requirements, business processes and feedback, then working with customers and development teams to turn them into practical product solutions and workflow enhancements.',
  },
];
