
export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role?: 'user' | 'admin';
  balance: number;
  unlockedTemplates: string[];
  createdAt: number;
}

export interface PaymentRequest {
  id: string;
  userId: string;
  userEmail: string;
  amount: number;
  method: 'Bkash' | 'Nagad' | 'Rocket';
  transactionId: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: number;
}

export interface CVData {
  id?: string;
  userId: string;
  title: string;
  templateId: string;
  updatedAt: number;
  photoUrl?: string;
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    summary: string;
    title: string;
  };
  detailedPersonal: {
    fatherName: string;
    motherName: string;
    dob: string;
    gender: string;
    bloodGroup: string;
    nid: string;
    birthRegistration: string;
    nationality: string;
    religion: string;
    disability: string;
    height: string;
    weight: string;
    maritalStatus: string;
    permanentAddress: string;
    presentAddress: string;
  };
  socialLinks: {
    linkedin: string;
    github: string;
    portfolio: string;
  };
  experience: Experience[];
  education: Education[];
  training: Training[];
  skills: string[];
  computerSkills: string[];
  languages: string[];
  interests: string[];
  extraCurricular: string[];
  declaration: string;
  projects: Project[];
  pageSetup?: PageSetup;
  breaks?: {
    [key: string]: boolean;
  };
}

export interface PageSetup {
  margins: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  orientation: 'portrait' | 'landscape';
  paperSize: 'Letter' | 'A4' | 'Legal' | 'Custom';
  customSize?: {
    width: number;
    height: number;
  };
}

export interface Experience {
  company: string;
  position: string;
  duration: string;
  description: string;
}

export interface Education {
  school: string;
  university?: string;
  degree: string;
  subject?: string;
  group?: string;
  result: string;
  year: string;
  duration: string;
  showDuration?: boolean;
}

export interface Training {
  courseName: string;
  institutionName: string;
  grade: string;
  duration: string;
}

export interface Project {
  name: string;
  link: string;
  description: string;
}

export interface Template {
  id: string;
  name: string;
  previewImage: string;
  category: 'Modern' | 'Minimal' | 'Creative' | 'Corporate' | 'Executive' | 'Traditional';
}
