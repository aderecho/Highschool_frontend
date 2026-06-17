<template>
  <div class="flex min-h-screen bg-portal-bg">

    <!-- Sidebar -->
    <aside :class="[
      'min-h-screen bg-portal-sidebar text-white flex flex-col fixed left-0 top-0 transition-all duration-300 z-50',
      sidebarOpen ? 'w-48' : 'w-14'
    ]">

      <!-- Logo + Hamburger -->
      <div class="flex items-center justify-between px-3 py-3 border-b border-white/10">
        <div v-if="sidebarOpen" class="flex items-center gap-2">
          <img src="/upc.png" class="w-7 h-7 rounded-full object-cover" alt="UPC Logo" />
          <img src="/upc1.png" class="w-7 h-7 rounded-full object-cover" alt="UP Logo" />
        </div>
        <button @click="sidebarOpen = !sidebarOpen" class="text-white hover:bg-white/10 p-1 rounded transition-colors ml-auto">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <!-- Main Menu -->
      <nav class="flex-1 px-2 py-4 flex flex-col gap-1 text-sm">
        <p v-if="sidebarOpen" class="text-white/40 text-xs uppercase tracking-wider mb-2 px-2">Main Menu</p>

        <NuxtLink to="/dashboard"
          class="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-white/10 transition-colors"
          active-class="bg-white/20 text-white font-semibold">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span v-if="sidebarOpen">Dashboard</span>
        </NuxtLink>

        <NuxtLink to="/schedule"
          class="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-white/10 transition-colors"
          active-class="bg-white/20 text-white font-semibold">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span v-if="sidebarOpen">View Schedule</span>
        </NuxtLink>

        <NuxtLink to="/evaluation"
          class="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-white/10 transition-colors"
          active-class="bg-white/20 text-white font-semibold">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
          <span v-if="sidebarOpen">Teacher Evaluation</span>
        </NuxtLink>

        

      </nav>

      <!-- Settings — Logout only -->
      <div class="px-2 py-4 border-t border-white/10 flex flex-col gap-1 text-sm">
        <p v-if="sidebarOpen" class="text-white/40 text-xs uppercase tracking-wider mb-2 px-2">Settings</p>
        <button class="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-white/10 transition-colors w-full text-left">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span v-if="sidebarOpen">Logout</span>
        </button>
      </div>

    </aside>

    <!-- Page Wrapper -->
    <div :class="['flex-1 flex flex-col transition-all duration-300', sidebarOpen ? 'ml-48' : 'ml-14']">

      <!-- Top Navbar -->
      <header class="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-40">
        <div>
          <h1 class="text-xl font-bold text-portal-text">Dashboard</h1>
          <p class="text-xs text-gray-400">Sunday, June 7, 2026 · School Year 2025–2026</p>
        </div>
        <div class="flex items-center gap-3 relative">
          <!-- Notification Bell -->
          <button class="relative p-2 rounded-full hover:bg-gray-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          <!-- Avatar + Dropdown -->
          <div class="relative">
            <div
              @click="profileOpen = !profileOpen"
              class="w-9 h-9 rounded-full bg-portal-accent text-portal-sidebar font-bold flex items-center justify-center text-sm cursor-pointer">
              JS
            </div>

            <!-- Profile Dropdown -->
            <div v-if="profileOpen" class="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-lg border border-gray-100 z-50">
              
              <!-- Profile Header -->
              <div class="bg-portal-sidebar rounded-t-xl p-4 flex items-center gap-3">
                <div class="w-12 h-12 rounded-full bg-portal-accent text-portal-sidebar font-bold flex items-center justify-center text-lg">
                  JS
                </div>
                <div>
                  <p class="font-semibold text-white text-sm">Juan Santos</p>
                  <p class="text-xs text-white/60">Grade 10 – Rosal</p>
                  <p class="text-xs text-white/60">School Year 2025–2026</p>
                </div>
              </div>

              <!-- Profile Details -->
              <div class="p-4 flex flex-col gap-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-gray-400">Student ID</span>
                  <span class="font-medium text-portal-text">2025-00123</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Section</span>
                  <span class="font-medium text-portal-text">Rosal</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Grade Level</span>
                  <span class="font-medium text-portal-text">Grade 10</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Email</span>
                  <span class="font-medium text-portal-text">j.santos@up.edu.ph</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Enrolled Subjects</span>
                  <span class="font-medium text-portal-text">8</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Attendance Rate</span>
                  <span class="font-medium text-green-600">96%</span>
                </div>
              </div>

              <!-- Actions -->
              <div class="border-t border-gray-100 p-3 flex flex-col gap-1">
                <NuxtLink to="/profile" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-50 text-sm text-portal-text transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  View Full Profile
                </NuxtLink>
                <button class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-50 text-sm text-red-500 transition-colors w-full text-left">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Logout
                </button>
              </div>

            </div>
          </div>

        </div>
      </header>

      <!-- Main Content -->
      <div class="flex gap-4 p-6 items-start">

        <!-- Left Column -->
        <div class="flex-1 flex flex-col gap-5">

          <!-- Stats Cards -->
          <div class="flex gap-4">
            <div class="bg-portal-card text-white rounded-xl p-5 w-48">
              <p class="text-xs text-white/70 mb-1">Enrolled Subjects</p>
              <p class="text-5xl font-bold">8</p>
              <p class="text-xs text-white/60 mt-2">This semester</p>
            </div>
            <div class="bg-white rounded-xl p-5 w-64" style="border: 2px solid #FFB81C;">
              <p class="text-xs text-gray-500 mb-1">Attendance Rate</p>
              <p class="text-5xl font-bold text-portal-text">96<span class="text-2xl">%</span></p>
              <p class="text-xs text-green-600 mt-2">↑ On track</p>
            </div>
          </div>

          <!-- Today's Class Schedule -->
          <div class="bg-white rounded-xl p-5 shadow-sm">
            <h2 class="text-base font-bold text-portal-text mb-4">Today's Class Schedule</h2>
            <table class="w-full text-sm">
              <thead>
                <tr class="text-left text-xs text-gray-400 uppercase border-b border-gray-100">
                  <th class="pb-2 font-medium">Time</th>
                  <th class="pb-2 font-medium">Subject</th>
                  <th class="pb-2 font-medium">Teacher</th>
                  <th class="pb-2 font-medium">Room</th>
                  <th class="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="cls in schedule" :key="cls.subject" class="border-b border-gray-50">
                  <td class="py-3">
                    <p class="font-medium text-portal-text">{{ cls.time }}</p>
                    <p class="text-xs text-gray-400">1 hr</p>
                  </td>
                  <td class="py-3 font-medium text-portal-text">{{ cls.subject }}</td>
                  <td class="py-3 text-gray-500">{{ cls.teacher }}</td>
                  <td class="py-3 text-gray-500">{{ cls.room }}</td>
                  <td class="py-3">
                    <span :class="[
                      'px-2 py-1 rounded text-xs font-medium',
                      cls.status === 'Ongoing' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-700'
                    ]">{{ cls.status }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <div class="flex justify-between items-center mt-3">
              <p class="text-xs text-portal-sidebar cursor-pointer hover:underline">View full schedule →</p>
              <p class="text-xs text-gray-400">4 classes · 4 hrs total today</p>
            </div>
          </div>

          <!-- Recent Activity -->
          <div class="bg-white rounded-xl p-5 shadow-sm">
            <h2 class="text-base font-bold text-portal-text mb-4">Recent Activity</h2>
            <table class="w-full text-sm">
              <thead>
                <tr class="text-left text-xs text-gray-400 uppercase border-b border-gray-100">
                  <th class="pb-2 font-medium">Action</th>
                  <th class="pb-2 font-medium">Subject / Class</th>
                  <th class="pb-2 font-medium">Date & Time</th>
                  <th class="pb-2 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="activity in recentActivity" :key="activity.date" class="border-b border-gray-50">
                  <td class="py-3">
                    <div class="flex items-center gap-2">
                      <span :class="[
                        'w-2 h-2 rounded-full flex-shrink-0',
                        activity.status === 'Done' ? 'bg-green-500' : 'bg-yellow-400'
                      ]"></span>
                      {{ activity.action }}
                    </div>
                  </td>
                  <td class="py-3 text-gray-500">{{ activity.subject }}</td>
                  <td class="py-3 text-gray-500">{{ activity.date }}</td>
                  <td class="py-3">
                    <span :class="[
                      'text-xs font-medium',
                      activity.status === 'Done' ? 'bg-green-500 text-white px-2 py-1 rounded' : 'text-orange-500'
                    ]">{{ activity.status }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>

        <!-- Right Column — Notifications -->
        <div class="w-64 flex-shrink-0 mt-40">
          <div class="bg-white rounded-xl p-4 shadow-sm">
            <div class="flex justify-between items-center mb-3">
              <h2 class="text-sm font-bold text-portal-text">Notifications</h2>
              <span class="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">2 new</span>
            </div>
            <div class="flex flex-col gap-3">
              <div v-for="notif in notifications" :key="notif.title" class="flex gap-2 items-start">
                <span :class="[
                  'w-2 h-2 rounded-full mt-1 flex-shrink-0',
                  notif.isNew ? 'bg-yellow-400' : 'bg-gray-300'
                ]"></span>
                <div>
                  <p class="text-xs font-semibold text-portal-text">{{ notif.title }}</p>
                  <p class="text-xs text-gray-400">{{ notif.source }}</p>
                </div>
              </div>
            </div>
            <p class="text-xs text-portal-sidebar mt-4 cursor-pointer hover:underline">View all →</p>
          </div>
        </div>

      </div>
    </div>

    <!-- Click outside to close profile dropdown -->
    <div v-if="profileOpen" @click="profileOpen = false" class="fixed inset-0 z-40"></div>

  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const sidebarOpen = ref(true)
const profileOpen = ref(false)

const schedule = [
  { time: '7:30 – 8:30',   subject: 'Mathematics 10', teacher: 'Mr. Ramos',  room: 'Rm 204', status: 'Ongoing'  },
  { time: '9:00 – 10:00',  subject: 'English 10',     teacher: 'Ms. Garcia', room: 'Rm 101', status: 'Upcoming' },
  { time: '10:30 – 11:30', subject: 'Science 10',     teacher: 'Ms. Lim',    room: 'Rm 302', status: 'Upcoming' },
  { time: '1:00 – 2:00',   subject: 'Filipino 10',    teacher: 'Mr. Cruz',   room: 'Rm 310', status: 'Upcoming' },
]

const recentActivity = [
  { action: 'Grade released',       subject: 'Math 10 · Q2',           date: 'Jun 5, 2026 · 10:42 AM', status: 'Done'    },
  { action: 'Evaluation submitted', subject: 'Mr. Ramos · Math 10',    date: 'Jun 5, 2026 · 9:00 AM',  status: 'Pending' },
  { action: 'Grade released',       subject: 'English 10 · Q2',        date: 'Jun 4, 2026 · 3:30 PM',  status: 'Done'    },
  { action: 'Profile updated',      subject: 'Account · Personal Info', date: 'Jun 3, 2026 · 2:17 PM',  status: 'Done'    },
]

const notifications = [
  { title: 'Midterm Exam Schedule',   source: 'Posted Jun 5 · Math Dept',  isNew: true  },
  { title: 'Class Photo Rescheduled', source: 'Posted Jun 4 · Registrar',  isNew: true  },
  { title: 'No School – Rizal Day',   source: 'Jun 19, 2026',              isNew: false },
]
</script>