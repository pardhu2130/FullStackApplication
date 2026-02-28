export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'student'
  studentId?: string
  department?: string
  year?: string
}

export interface Course {
  id: string
  code: string
  name: string
  instructor: string
  description: string
  credits: number
  capacity: number
  enrolled: number
  schedule: ScheduleSlot[]
  department: string
  semester: string
  prerequisites?: string[]
  status: 'active' | 'inactive'
}

export interface ScheduleSlot {
  id: string
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'
  startTime: string
  endTime: string
  room: string
  type: 'lecture' | 'lab' | 'tutorial'
}

export interface Registration {
  id: string
  studentId: string
  courseId: string
  status: 'pending' | 'approved' | 'rejected' | 'dropped'
  registrationDate: string
  grade?: string
}

export interface Conflict {
  type: 'time' | 'prerequisite' | 'capacity'
  message: string
  courseId: string
  severity: 'error' | 'warning'
}

export interface ScheduleConflict {
  courseId1: string
  courseId2: string
  day: string
  time: string
  message: string
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: Omit<User, 'id'> & { password: string }) => Promise<boolean>
  logout: () => void
  loading: boolean
}