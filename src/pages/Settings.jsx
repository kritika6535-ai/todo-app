import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LuUser,
  LuMail,
  LuLock,
  LuBell,
  LuPalette,
  LuLayoutGrid,
  LuSave,
  LuCamera,
  LuEye,
  LuMoon,
  LuSun,
  LuMonitor
} from 'react-icons/lu';
import { Card, Button, Input, Toggle, Badge, Avatar } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { toastSuccess } from '../components/ui/Toast';
import { ACCENT_COLORS } from '../data/constants';
import { cn } from '../utils/helpers';

export const Settings = () => {
  const { theme, setTheme, settings, updateSettings, isDark } = useTheme();
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
    notifications: settings?.notifications ?? true,
    weeklyReport: settings?.weeklyReport ?? true
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: LuUser },
    { id: 'appearance', label: 'Appearance', icon: LuPalette },
    { id: 'notifications', label: 'Notifications', icon: LuBell },
    { id: 'account', label: 'Account', icon: LuLock }
  ];

  const handleSaveProfile = () => {
    updateUser({ name: profileData.name, email: profileData.email, bio: profileData.bio });
    updateSettings({
      notifications: profileData.notifications,
      weeklyReport: profileData.weeklyReport
    });
    toastSuccess('Settings saved successfully');
  };

  const ProfileTab = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Profile Information
        </h3>
        <div className="flex items-center gap-6 mb-6">
          <div className="relative">
            <Avatar name={profileData.name} size="xl" />
            <button className="absolute bottom-0 right-0 p-2 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-colors">
              <LuCamera className="w-4 h-4" />
            </button>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              JPG, PNG or GIF. 1MB max.
            </p>
            <Button variant="secondary" size="sm" className="mt-2">
              Upload Photo
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            value={profileData.name}
            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
            placeholder="Your name"
          />
          <Input
            label="Email"
            type="email"
            value={profileData.email}
            onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
            placeholder="your@email.com"
          />
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Bio
          </label>
          <textarea
            value={profileData.bio}
            onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
            placeholder="Tell us about yourself..."
            rows={3}
            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 resize-none"
          />
        </div>

        <Button onClick={handleSaveProfile} icon={LuSave} className="mt-4">
          Save Changes
        </Button>
      </Card>
    </div>
  );

  const AppearanceTab = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Appearance
      </h3>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Theme
          </label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'light', label: 'Light', icon: LuSun },
              { id: 'dark', label: 'Dark', icon: LuMoon },
              { id: 'system', label: 'System', icon: LuMonitor }
            ].map(option => (
              <button
                key={option.id}
                onClick={() => setTheme(option.id)}
                className={cn(
                  'flex flex-col items-center gap-2 p-4 rounded-xl border transition-all',
                  theme === option.id
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                )}
              >
                <option.icon className={cn(
                  'w-6 h-6',
                  theme === option.id ? 'text-primary-500' : 'text-gray-400'
                )} />
                <span className={cn(
                  'text-sm font-medium',
                  theme === option.id ? 'text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400'
                )}>
                  {option.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Accent Color
          </label>
          <div className="flex flex-wrap gap-3">
            {ACCENT_COLORS.map(color => (
              <button
                key={color.id}
                onClick={() => updateSettings({ accentColor: color.id })}
                className={cn(
                  'w-10 h-10 rounded-full transition-transform hover:scale-110 flex items-center justify-center',
                  `bg-gradient-to-br ${color.gradient}`,
                  settings.accentColor === color.id && 'ring-2 ring-offset-2 ring-primary-500 dark:ring-offset-gray-800'
                )}
                title={color.name}
              >
                {settings.accentColor === color.id && (
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Default View
          </label>
          <div className="flex gap-2">
            {['list', 'grid', 'kanban'].map(view => (
              <button
                key={view}
                onClick={() => updateSettings({ defaultView: view })}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all',
                  settings.defaultView === view
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                )}
              >
                {view}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );

  const NotificationsTab = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Notification Preferences
      </h3>

      <div className="space-y-4">
        <Toggle
          enabled={profileData.notifications}
          onChange={(v) => setProfileData({ ...profileData, notifications: v })}
          label="Push Notifications"
          description="Receive push notifications for task reminders"
        />

        <Toggle
          enabled={profileData.weeklyReport}
          onChange={(v) => setProfileData({ ...profileData, weeklyReport: v })}
          label="Weekly Report"
          description="Get a weekly summary of your productivity"
        />

        <Toggle
          enabled={false}
          onChange={() => {}}
          label="Email Notifications"
          description="Receive updates via email"
        />

        <Toggle
          enabled={true}
          onChange={() => {}}
          label="Task Reminders"
          description="Get reminded about upcoming deadlines"
        />
      </div>

      <Button onClick={handleSaveProfile} icon={LuSave} className="mt-6">
        Save Preferences
      </Button>
    </Card>
  );

  const AccountTab = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Change Password
        </h3>
        <div className="space-y-4">
          <Input
            type="password"
            label="Current Password"
            placeholder="Enter current password"
            icon={LuLock}
          />
          <Input
            type="password"
            label="New Password"
            placeholder="Enter new password"
            icon={LuLock}
          />
          <Input
            type="password"
            label="Confirm New Password"
            placeholder="Confirm new password"
            icon={LuLock}
          />
          <Button>Update Password</Button>
        </div>
      </Card>

      <Card className="p-6 border-error-200 dark:border-error-800">
        <h3 className="text-lg font-semibold text-error-500 mb-4">
          Danger Zone
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <Button variant="danger">Delete Account</Button>
      </Card>
    </div>
  );

  const renderTab = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileTab />;
      case 'appearance':
        return <AppearanceTab />;
      case 'notifications':
        return <NotificationsTab />;
      case 'account':
        return <AccountTab />;
      default:
        return <ProfileTab />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 pb-8"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card className="p-2">
            <nav className="space-y-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left',
                    activeTab === tab.id
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                  )}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </nav>
          </Card>
        </div>

        <div className="lg:col-span-3">
          {renderTab()}
        </div>
      </div>
    </motion.div>
  );
};
