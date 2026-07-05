/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  imageUrl: string;
  tags: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  stats?: { label: string; value: string }[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: 'Layout' | 'Code' | 'Search' | 'GitBranch' | 'Smartphone' | 'Cpu';
  color: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  avatarUrl: string;
}
