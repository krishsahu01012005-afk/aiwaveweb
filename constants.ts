import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  'Storage',
  'Design',
  'Productivity',
  'Development',
  'Communication'
];

export const PRODUCTS: Product[] = [
  // Storage
  { id: 's1', name: 'Google Drive', category: 'Storage', description: 'Secure cloud storage and collaboration suite.', rating: 4.8, popular: true, domain: 'drive.google.com', price: 12.00 },
  { id: 's2', name: 'OneDrive', category: 'Storage', description: 'Microsoft cloud storage solution.', rating: 4.5, domain: 'microsoft.com', price: 10.00 },
  { id: 's3', name: 'Dropbox', category: 'Storage', description: 'Smart workspace for collaboration and file sharing.', rating: 4.6, domain: 'dropbox.com', price: 15.00 },
  { id: 's4', name: 'Mega', category: 'Storage', description: 'Privacy-focused cloud storage with end-to-end encryption.', rating: 4.3, domain: 'mega.io', price: 5.00 },
  { id: 's5', name: 'Box', category: 'Storage', description: 'Enterprise cloud content management.', rating: 4.4, domain: 'box.com', price: 20.00 },
  { id: 's6', name: 'pCloud', category: 'Storage', description: 'Secure cloud storage with client-side encryption.', rating: 4.7, domain: 'pcloud.com', price: 8.00 },
  { id: 's7', name: 'iCloud', category: 'Storage', description: 'Seamless cloud storage for Apple ecosystem.', rating: 4.6, domain: 'apple.com', price: 2.00 },

  // Design
  { id: 'd1', name: 'Canva', category: 'Design', description: 'Design platform for graphics & presentations made easy.', rating: 4.9, popular: true, domain: 'canva.com', price: 15.00 },
  { id: 'd2', name: 'Adobe CC', category: 'Design', description: 'Complete creative suite for professionals.', rating: 4.8, domain: 'adobe.com', price: 59.99 },
  { id: 'd3', name: 'Photoshop', category: 'Design', description: 'Industry-standard photo editing software.', rating: 4.9, domain: 'photoshop.com', price: 22.99 },
  { id: 'd4', name: 'Figma', category: 'Design', description: 'Collaborative interface design tool for teams.', rating: 4.9, popular: true, domain: 'figma.com', price: 15.00 },
  { id: 'd5', name: 'Sketch', category: 'Design', description: 'Digital design toolkit for Mac.', rating: 4.5, domain: 'sketch.com', price: 99.00 },
  { id: 'd6', name: 'Illustrator', category: 'Design', description: 'Vector graphics & illustration software.', rating: 4.8, domain: 'adobe.com', price: 22.99 },
  { id: 'd7', name: 'CorelDRAW', category: 'Design', description: 'Professional vector illustration and design.', rating: 4.3, domain: 'coreldraw.com', price: 25.00 },
  { id: 'd8', name: 'Affinity', category: 'Design', description: 'Fast & powerful graphic design tool.', rating: 4.7, domain: 'affinity.serif.com', price: 49.99 },

  // Productivity
  { id: 'p1', name: 'Notion', category: 'Productivity', description: 'All-in-one workspace for notes and docs.', rating: 4.9, popular: true, domain: 'notion.so', price: 10.00 },
  { id: 'p2', name: 'Trello', category: 'Productivity', description: 'Visual project management with Kanban boards.', rating: 4.6, domain: 'trello.com', price: 12.50 },
  { id: 'p3', name: 'Asana', category: 'Productivity', description: 'Work & task management platform for teams.', rating: 4.7, domain: 'asana.com', price: 13.49 },
  { id: 'p4', name: 'ClickUp', category: 'Productivity', description: 'Productivity & workflow automation platform.', rating: 4.5, domain: 'clickup.com', price: 9.00 },
  { id: 'p5', name: 'Monday.com', category: 'Productivity', description: 'Team collaboration & project management OS.', rating: 4.6, domain: 'monday.com', price: 24.00 },
  { id: 'p6', name: 'Evernote', category: 'Productivity', description: 'Notes, tasks & organization anywhere.', rating: 4.4, domain: 'evernote.com', price: 8.99 },
  { id: 'p7', name: 'Todoist', category: 'Productivity', description: 'The world\'s #1 task management tool.', rating: 4.8, domain: 'todoist.com', price: 5.00 },
  { id: 'p8', name: 'Airtable', category: 'Productivity', description: 'Flexible database meets spreadsheet.', rating: 4.7, domain: 'airtable.com', price: 20.00 },

  // Development
  { id: 'dev1', name: 'GitHub', category: 'Development', description: 'Code hosting & version control platform.', rating: 4.9, popular: true, domain: 'github.com', price: 4.00 },
  { id: 'dev2', name: 'GitLab', category: 'Development', description: 'Complete DevOps lifecycle platform.', rating: 4.7, domain: 'gitlab.com', price: 19.00 },
  { id: 'dev3', name: 'Bitbucket', category: 'Development', description: 'Git-based source control for teams.', rating: 4.4, domain: 'bitbucket.org', price: 3.00 },
  { id: 'dev4', name: 'VS Code', category: 'Development', description: 'Lightweight, extensible code editor.', rating: 4.9, domain: 'code.visualstudio.com', price: 0.00 },
  { id: 'dev5', name: 'JetBrains', category: 'Development', description: 'Powerful IDEs for professional developers.', rating: 4.8, domain: 'jetbrains.com', price: 49.90 },
  { id: 'dev6', name: 'Android Studio', category: 'Development', description: 'The official IDE for Android development.', rating: 4.6, domain: 'developer.android.com', price: 0.00 },
  { id: 'dev7', name: 'Xcode', category: 'Development', description: 'Build apps for all Apple platforms.', rating: 4.5, domain: 'developer.apple.com', price: 0.00 },
  { id: 'dev8', name: 'AWS', category: 'Development', description: 'Comprehensive cloud services & deployment.', rating: 4.8, domain: 'aws.amazon.com', price: 0.00 },
  { id: 'dev9', name: 'Google Cloud', category: 'Development', description: 'High-performance cloud computing platform.', rating: 4.7, domain: 'cloud.google.com', price: 0.00 },
  { id: 'dev10', name: 'Docker', category: 'Development', description: 'Enterprise container management.', rating: 4.8, domain: 'docker.com', price: 5.00 },
  { id: 'dev11', name: 'Postman', category: 'Development', description: 'API development and testing platform.', rating: 4.7, domain: 'postman.com', price: 12.00 },

  // Communication
  { id: 'c1', name: 'Slack', category: 'Communication', description: 'Messaging app for business teams.', rating: 4.8, popular: true, domain: 'slack.com', price: 8.75 },
  { id: 'c2', name: 'Zoom', category: 'Communication', description: 'Video conferencing and web conferencing.', rating: 4.7, domain: 'zoom.us', price: 14.99 },
  { id: 'c3', name: 'Teams', category: 'Communication', description: 'Unified communication and collaboration.', rating: 4.5, domain: 'microsoft.com', price: 4.00 },
  { id: 'c4', name: 'Discord', category: 'Communication', description: 'Voice, video and chat for communities.', rating: 4.9, domain: 'discord.com', price: 0.00 },
  { id: 'c5', name: 'Google Meet', category: 'Communication', description: 'Secure video meetings for business.', rating: 4.6, domain: 'meet.google.com', price: 0.00 },
  { id: 'c6', name: 'Skype', category: 'Communication', description: 'Video calls & messaging for everyone.', rating: 4.2, domain: 'skype.com', price: 0.00 },
  { id: 'c7', name: 'WhatsApp', category: 'Communication', description: 'Simple, secure business messaging.', rating: 4.7, domain: 'whatsapp.com', price: 0.00 },
  { id: 'c8', name: 'Telegram', category: 'Communication', description: 'Cloud-based messaging focused on speed.', rating: 4.8, domain: 'telegram.org', price: 0.00 },
];