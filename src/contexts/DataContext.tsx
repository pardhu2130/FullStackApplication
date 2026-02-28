import React, { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import type { Course, Registration, ScheduleConflict } from '../types'

interface DataContextType {
  courses: Course[]
  registrations: Registration[]
  addCourse: (course: Course) => void
  updateCourse: (id: string, course: Partial<Course>) => void
  deleteCourse: (id: string) => void
  registerForCourse: (studentId: string, courseId: string) => Promise<boolean>
  dropCourse: (registrationId: string) => void
  getStudentRegistrations: (studentId: string) => Registration[]
  checkScheduleConflicts: (studentId: string, courseId: string) => ScheduleConflict[]
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export const useData = () => {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

interface DataProviderProps {
  children: ReactNode
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [courses, setCourses] = useState<Course[]>([])
  const [registrations, setRegistrations] = useState<Registration[]>([])

  useEffect(() => {
    // Initialize with mock data
    const mockCourses: Course[] = [
      {
        id: '1',
        code: 'CS101',
        name: 'Introduction to Computer Science',
        instructor: 'Dr. Sarah Johnson',
        description: 'Fundamental concepts of programming and computer science.',
        credits: 3,
        capacity: 30,
        enrolled: 25,
        department: 'Computer Science',
        semester: 'Fall 2024',
        status: 'active',
        schedule: [
          {
            id: '1-1',
            day: 'Monday',
            startTime: '09:00',
            endTime: '10:30',
            room: 'Room 101',
            type: 'lecture'
          },
          {
            id: '1-2',
            day: 'Wednesday',
            startTime: '09:00',
            endTime: '10:30',
            room: 'Room 101',
            type: 'lecture'
          }
        ]
      },
      {
        id: '2',
        code: 'CS201',
        name: 'Data Structures and Algorithms',
        instructor: 'Prof. Michael Chen',
        description: 'Advanced data structures and algorithm analysis.',
        credits: 4,
        capacity: 25,
        enrolled: 20,
        department: 'Computer Science',
        semester: 'Fall 2024',
        status: 'active',
        prerequisites: ['CS101'],
        schedule: [
          {
            id: '2-1',
            day: 'Tuesday',
            startTime: '14:00',
            endTime: '15:30',
            room: 'Room 205',
            type: 'lecture'
          },
          {
            id: '2-2',
            day: 'Thursday',
            startTime: '14:00',
            endTime: '15:30',
            room: 'Room 205',
            type: 'lecture'
          }
        ]
      },
      {
        id: '3',
        code: 'MATH101',
        name: 'Calculus I',
        instructor: 'Dr. Emily Brown',
        description: 'Introduction to differential and integral calculus.',
        credits: 4,
        capacity: 40,
        enrolled: 35,
        department: 'Mathematics',
        semester: 'Fall 2024',
        status: 'active',
        schedule: [
          {
            id: '3-1',
            day: 'Monday',
            startTime: '11:00',
            endTime: '12:30',
            room: 'Room 301',
            type: 'lecture'
          },
          {
            id: '3-2',
            day: 'Wednesday',
            startTime: '11:00',
            endTime: '12:30',
            room: 'Room 301',
            type: 'lecture'
          },
          {
            id: '3-3',
            day: 'Friday',
            startTime: '11:00',
            endTime: '12:30',
            room: 'Room 301',
            type: 'lecture'
          }
        ]
      }
    ]

    const mockRegistrations: Registration[] = [
      {
        id: '1',
        studentId: '2',
        courseId: '1',
        status: 'approved',
        registrationDate: '2024-01-15'
      }
    ]

    setCourses(mockCourses)
    setRegistrations(mockRegistrations)
  }, [])

  const addCourse = (course: Course) => {
    setCourses(prev => [...prev, course])
  }

  const updateCourse = (id: string, courseUpdate: Partial<Course>) => {
    setCourses(prev => prev.map(course => 
      course.id === id ? { ...course, ...courseUpdate } : course
    ))
  }

  const deleteCourse = (id: string) => {
    setCourses(prev => prev.filter(course => course.id !== id))
    setRegistrations(prev => prev.filter(reg => reg.courseId !== id))
  }

  const registerForCourse = async (studentId: string, courseId: string): Promise<boolean> => {
    const course = courses.find(c => c.id === courseId)
    if (!course) return false

    if (course.enrolled >= course.capacity) {
      return false
    }

    const existingRegistration = registrations.find(
      r => r.studentId === studentId && r.courseId === courseId
    )
    if (existingRegistration) {
      return false
    }

    const newRegistration: Registration = {
      id: Date.now().toString(),
      studentId,
      courseId,
      status: 'approved',
      registrationDate: new Date().toISOString().split('T')[0]
    }

    setRegistrations(prev => [...prev, newRegistration])
    setCourses(prev => prev.map(c => 
      c.id === courseId ? { ...c, enrolled: c.enrolled + 1 } : c
    ))

    return true
  }

  const dropCourse = (registrationId: string) => {
    const registration = registrations.find(r => r.id === registrationId)
    if (registration) {
      setRegistrations(prev => prev.filter(r => r.id !== registrationId))
      setCourses(prev => prev.map(c => 
        c.id === registration.courseId ? { ...c, enrolled: Math.max(0, c.enrolled - 1) } : c
      ))
    }
  }

  const getStudentRegistrations = (studentId: string) => {
    return registrations.filter(r => r.studentId === studentId)
  }

  const checkScheduleConflicts = (studentId: string, courseId: string): ScheduleConflict[] => {
    const conflicts: ScheduleConflict[] = []
    const newCourse = courses.find(c => c.id === courseId)
    if (!newCourse) return conflicts

    const studentRegs = getStudentRegistrations(studentId).filter(r => r.status === 'approved')
    
    studentRegs.forEach(reg => {
      const existingCourse = courses.find(c => c.id === reg.courseId)
      if (!existingCourse) return

      newCourse.schedule.forEach(newSlot => {
        existingCourse.schedule.forEach(existingSlot => {
          if (newSlot.day === existingSlot.day) {
            const newStart = newSlot.startTime
            const newEnd = newSlot.endTime
            const existingStart = existingSlot.startTime
            const existingEnd = existingSlot.endTime

            if ((newStart < existingEnd && newEnd > existingStart)) {
              conflicts.push({
                courseId1: courseId,
                courseId2: reg.courseId,
                day: newSlot.day,
                time: `${newStart}-${newEnd}`,
                message: `Time conflict with ${existingCourse.code} on ${newSlot.day}`
              })
            }
          }
        })
      })
    })

    return conflicts
  }

  const value: DataContextType = {
    courses,
    registrations,
    addCourse,
    updateCourse,
    deleteCourse,
    registerForCourse,
    dropCourse,
    getStudentRegistrations,
    checkScheduleConflicts
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}