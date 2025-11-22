export const PERMISSIONS = {
  // Listings
  'listings.view': 'مشاهده آگهیها',
  'listings.approve': 'تایید آگهیها',
  'listings.reject': 'رد آگهیها',
  'listings.delete': 'حذف آگهیها',
  'listings.edit': 'ویرایش آگهیها',
  
  // Users
  'users.view': 'مشاهده کاربران',
  'users.ban': 'مسدود کردن کاربران',
  'users.delete': 'حذف کاربران',
  'users.edit': 'ویرایش کاربران',
  
  // Reports
  'reports.view': 'مشاهده گزارشات',
  'reports.handle': 'رسیدگی به گزارشات',
  
  // Categories & Cities
  'categories.manage': 'مدیریت دستهبندیها',
  'cities.manage': 'مدیریت شهرها',
  
  // Analytics
  'analytics.view': 'مشاهده آمار',
  'logs.view': 'مشاهده لاگها',
  
  // Admins (Super Admin only)
  'admins.create': 'ایجاد ادمین',
  'admins.delete': 'حذف ادمین',
  'admins.edit': 'ویرایش ادمین',
} as const;

export type Permission = keyof typeof PERMISSIONS;

export const ADMIN_LEVELS = {
  none: 'کاربر عادی',
  moderator: 'مدیر محتوا',
  admin: 'ادمین',
  super: 'سوپر ادمین',
} as const;

export type AdminLevel = keyof typeof ADMIN_LEVELS;

// Default permissions for each level
export const DEFAULT_PERMISSIONS: Record<AdminLevel, Permission[]> = {
  none: [],
  moderator: ['listings.view', 'listings.approve', 'listings.reject'],
  admin: [
    'listings.view', 'listings.approve', 'listings.reject', 'listings.delete',
    'users.view', 'reports.view', 'reports.handle', 'analytics.view'
  ],
  super: Object.keys(PERMISSIONS) as Permission[],
};
