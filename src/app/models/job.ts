import { Employer } from "./employer";

export interface Job {
    jobId: number;
    jobTitle: string;
    jobDescription: string;
    location: string;
    salary: number;
    jobType: 'full_time' | 'part_time' | 'contract';
    skillsRequired: string;
    postedDate: string;
    status: 'active' | 'inactive';
    employer: Employer;
  }
  
