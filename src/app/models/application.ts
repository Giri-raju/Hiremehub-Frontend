import { Job } from "./job";

export interface Application {
    applicationId: number;
    appliedDate: string;
    status: string;
    job: Job;
    seeker: {
      seekerId: number;
      name: string;
      experienceYears: number;
    };
  }
  
