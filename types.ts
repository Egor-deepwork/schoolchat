export enum UserRole {
  TEACHER = 'TEACHER',
  PARENT = 'PARENT',
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN',
  GUEST = 'GUEST'
}

export enum Screen {
  WELCOME = 'WELCOME',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  CHAT = 'CHAT',
  AI_ASSISTANT = 'AI_ASSISTANT',
  DOCUMENTS = 'DOCUMENTS',
  NOTIFICATIONS = 'NOTIFICATIONS',
  PROFILE = 'PROFILE'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  school?: string;
  grade?: string; // This serves as "Class Name" for the teacher
  email?: string;
}

export interface Attachment {
  type: 'image' | 'video' | 'file';
  url: string; // Base64 for demo
  name: string;
}

export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: string; // ISO string for serialization
  isAiTask?: boolean;
  attachment?: Attachment;
}

export interface Task {
  id: string;
  chatId: string;
  creatorId: string;
  title: string;
  subject: string;
  dueDate: string;
  progress: number;
  status: 'pending' | 'in-progress' | 'completed' | 'grading';
  assignees: string[]; // User IDs
}

export interface Chat {
  id: string;
  name: string;
  participants: string[];
  type: 'class' | 'direct';
  isCallActive?: boolean;
}

export interface Meeting {
  id: string;
  chatId: string;
  creatorId: string;
  title: string;
  startTime: string; // ISO Date
  durationMinutes: number;
}

export interface DocRequest {
  id: string;
  creatorId: string;
  title: string;
  deadline: string;
  totalExpected: number;
  createdAt: string;
  targetRole: UserRole; // STUDENT or PARENT
}

export interface DocSubmission {
  id: string;
  requestId: string;
  userId: string;
  userName: string;
  fileUrl: string;
  fileName: string;
  submittedAt: string;
}
