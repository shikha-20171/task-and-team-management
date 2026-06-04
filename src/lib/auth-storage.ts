'use client';

import type { StoredAuthSession, StoredRegisteredUser } from '@/lib/types/auth';

export const AUTH_SESSION_STORAGE_KEY = 'team-management-auth-session';
export const AUTH_USERS_STORAGE_KEY = 'team-management-auth-users';

export function saveAuthSession(session: StoredAuthSession) {
  window.localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function getAuthSession() {
  const rawValue = window.localStorage.getItem(AUTH_SESSION_STORAGE_KEY);
  if (!rawValue) {
    return null;
  }

  try {
    return JSON.parse(rawValue) as StoredAuthSession;
  } catch {
    window.localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
    return null;
  }
}

export function saveRegisteredUser(user: StoredRegisteredUser) {
  const users = getRegisteredUsers();
  const nextUsers = [user, ...users.filter((item) => item.email.toLowerCase() !== user.email.toLowerCase())];
  window.localStorage.setItem(AUTH_USERS_STORAGE_KEY, JSON.stringify(nextUsers));
}

export function getRegisteredUsers() {
  const rawValue = window.localStorage.getItem(AUTH_USERS_STORAGE_KEY);
  if (!rawValue) {
    return [];
  }

  try {
    return JSON.parse(rawValue) as StoredRegisteredUser[];
  } catch {
    window.localStorage.removeItem(AUTH_USERS_STORAGE_KEY);
    return [];
  }
}
